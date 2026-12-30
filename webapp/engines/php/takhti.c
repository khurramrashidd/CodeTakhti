/* CodeTakhti's front end for PHP. It does one thing and ends:
     takhti program /project/main.php      runs a program, like "php main.php"
     takhti page /project/index.php        answers one request, like "php -S". The request is in the
                                           environment, the way CGI does it, and its body on stdin.
   Written by Ibtidaa Tech after the examples in sapi/cli and sapi/embed. */
#include "php.h"
#include "SAPI.h"
#include "php_main.h"
#include "php_variables.h"
#include "php_ini.h"
#include "zend_exceptions.h"
#include "ext/standard/php_standard.h"
#include "zend_smart_str.h"

static bool page;
extern char **environ;

static size_t out(const char *text, size_t length)
{
	size_t done = 0;
	while (done < length) {
		ssize_t n = write(1, text + done, length - done);
		if (n <= 0) { php_handle_aborted_connection(); return done; }
		done += n;
	}
	return done;
}
static void send_header(sapi_header_struct *h, void *context)
{
	if (h) { out(h->header, h->header_len); }
	out("\r\n", 2);
}
static int send_headers(sapi_headers_struct *h)
{
	char line[64]; int n;
	if (!page) return SAPI_HEADER_SENT_SUCCESSFULLY;
	n = snprintf(line, sizeof line, "Status: %d\r\n", h->http_response_code ? h->http_response_code : 200);
	out(line, n);
	return SAPI_HEADER_DO_SEND;
}
static size_t read_post(char *to, size_t length)
{
	if (!page) return 0; /* a program's input is typed by the person, and nothing of it may be read at the end */
	size_t done = 0;
	while (done < length) { ssize_t n = read(0, to + done, length - done); if (n <= 0) break; done += n; }
	return done;
}
static char *read_cookies(void) { return getenv("HTTP_COOKIE"); }
static void server_variables(zval *into)
{
	php_import_environment_variables(into);
	if (page) return;
	const char *self = SG(request_info).path_translated ? SG(request_info).path_translated : "";
	static const char *names[] = { "PHP_SELF", "SCRIPT_NAME", "SCRIPT_FILENAME", "PATH_TRANSLATED" };
	for (int i = 0; i < 4; i++) {
		size_t length = strlen(self); char *value = (char *) self;
		if (sapi_module.input_filter(PARSE_SERVER, names[i], &value, length, &length)) php_register_variable(names[i], value, into);
	}
	php_register_variable("DOCUMENT_ROOT", "", into);
}
/* Mistakes on a page are shown in the page and also sent to the console of the app. */
static void log_message(const char *text, int type) { fprintf(stderr, "%s\n", text); }
static int start_up(sapi_module_struct *m) { return php_module_startup(m, NULL); }

/* {{{ readline(): waits for one line */
ZEND_BEGIN_ARG_WITH_RETURN_TYPE_MASK_EX(info_readline, 0, 0, MAY_BE_STRING | MAY_BE_FALSE)
	ZEND_ARG_TYPE_INFO_WITH_DEFAULT_VALUE(0, prompt, IS_STRING, 1, "null")
ZEND_END_ARG_INFO()
ZEND_FUNCTION(readline)
{
	zend_string *prompt = NULL; smart_str line = {0}; char c; ssize_t n; bool any = false;
	ZEND_PARSE_PARAMETERS_START(0, 1)
		Z_PARAM_OPTIONAL
		Z_PARAM_STR_OR_NULL(prompt)
	ZEND_PARSE_PARAMETERS_END();
	if (prompt) PHPWRITE(ZSTR_VAL(prompt), ZSTR_LEN(prompt));
	php_output_flush_all();
	while ((n = read(0, &c, 1)) == 1) { any = true; if (c == '\n') break; if (c != '\r') smart_str_appendc(&line, c); }
	if (!any) { smart_str_free(&line); RETURN_FALSE; }
	RETURN_STR(smart_str_extract(&line));
}
ZEND_BEGIN_ARG_WITH_RETURN_TYPE_INFO_EX(info_history, 0, 1, IS_TRUE, 0)
	ZEND_ARG_TYPE_INFO(0, prompt, IS_STRING, 0)
ZEND_END_ARG_INFO()
ZEND_FUNCTION(readline_add_history)
{
	zend_string *line;
	ZEND_PARSE_PARAMETERS_START(1, 1)
		Z_PARAM_STR(line)
	ZEND_PARSE_PARAMETERS_END();
	RETURN_TRUE;
}
static const zend_function_entry more_functions[] = {
	ZEND_FE(readline, info_readline)
	ZEND_FE(readline_add_history, info_history)
	ZEND_FE_END
};
/* }}} */

static sapi_module_struct takhti = {
	"cli", "CodeTakhti", start_up, php_module_shutdown_wrapper, NULL, NULL, out, NULL, NULL, NULL, php_error, NULL, send_headers, send_header,
	read_post, read_cookies, server_variables, log_message, NULL, NULL, STANDARD_SAPI_MODULE_PROPERTIES
};

static void stream_constant(const char *name, const char *address, const char *mode)
{
	zend_constant c; php_stream *s = php_stream_open_wrapper_ex((char *) address, (char *) mode, 0, NULL, NULL);
	if (!s) return;
	s->flags |= PHP_STREAM_FLAG_NO_RSCR_DTOR_CLOSE;
	php_stream_to_zval(s, &c.value);
	Z_CONSTANT_FLAGS(c.value) = 0;
	c.name = zend_string_init_interned(name, strlen(name), 0);
	zend_register_constant(&c);
}

int main(int argc, char **argv)
{
	zend_file_handle file; static char ini[2048]; char *length; int status = 1; const char *zone = getenv("CT_ZONE");
	if (argc < 3) { fputs("takhti program|page file\n", stderr); return 2; }
	page = !strcmp(argv[1], "page");
	zend_signal_startup();
	sapi_startup(&takhti);
	if (page) { takhti.name = "cli-server"; takhti.pretty_name = "CodeTakhti page"; }
	snprintf(ini, sizeof ini,
		"display_errors=%s\nhtml_errors=%d\nlog_errors=%d\nerror_reporting=E_ALL\nimplicit_flush=1\noutput_buffering=0\n"
		"max_execution_time=0\nmax_input_time=-1\nregister_argc_argv=1\nzend.assertions=1\nzend.exception_ignore_args=0\nmemory_limit=128M\n"
		"date.timezone=%s\nsession.save_path=/tmp\nsession.gc_probability=0\nupload_tmp_dir=/tmp\nsys_temp_dir=/tmp\nupload_max_filesize=8M\npost_max_size=10M\n"
		"expose_php=0\nvariables_order=EGPCS\nrequest_order=GP\nenable_dl=0\nuser_ini.filename=\n%s%s\n",
		page ? "1" : "stderr", page, page, zone && *zone ? zone : "UTC", page ? "output_buffering=4096\nimplicit_flush=0\n" : "", getenv("CT_INI") ? getenv("CT_INI") : "");
	takhti.ini_entries = ini;
	takhti.php_ini_ignore = 1;
	takhti.additional_functions = more_functions;
	takhti.phpinfo_as_text = !page;
	if (takhti.startup(&takhti) == FAILURE) return 3;

	if (!page) SG(options) |= SAPI_OPTION_NO_CHDIR;
	SG(server_context) = (void *) 1;
	SG(request_info).argc = argc - 2;
	SG(request_info).argv = argv + 2;
	SG(request_info).path_translated = argv[2];
	if (page) {
		SG(request_info).request_method = getenv("REQUEST_METHOD");
		SG(request_info).query_string = getenv("QUERY_STRING");
		SG(request_info).request_uri = getenv("REQUEST_URI");
		SG(request_info).content_type = getenv("CONTENT_TYPE");
		length = getenv("CONTENT_LENGTH");
		SG(request_info).content_length = length ? atoll(length) : 0;
		SG(sapi_headers).http_response_code = 200;
		SG(request_info).proto_num = 1001;
	}
	if (!page) chdir("/project");
	if (php_request_startup() == FAILURE) { php_module_shutdown(); return 3; }
	if (!page) {
		stream_constant("STDIN", "php://stdin", "rb"); stream_constant("STDOUT", "php://stdout", "wb"); stream_constant("STDERR", "php://stderr", "wb");
	}
	zend_first_try {
		FILE *script = fopen(argv[2], "rb");
		if (script) zend_stream_init_fp(&file, script, argv[2]); else zend_stream_init_filename(&file, argv[2]);
		file.primary_script = 1;
		CG(skip_shebang) = 1;
		php_execute_script(&file);
		zend_destroy_file_handle(&file);
		status = EG(exit_status);
	} zend_catch {
		status = EG(exit_status);
	} zend_end_try();
	php_request_shutdown(NULL);
	/* The whole memory goes away with the program, so nothing else has to be tidied up. */
	fflush(stderr);
	_exit(status);
}
