// Made from PHP 8.4 itself: its functions with their inputs, the methods of common classes, and class names.
export const FUNCS = `abs(num):int|float
acos(num):float
acosh(num):float
addcslashes(string, characters):string
addslashes(string):string
array_all(array, callback):bool
array_any(array, callback):bool
array_change_key_case(array, case?):array
array_chunk(array, length, preserve_keys?):array
array_column(array, column_key, index_key?):array
array_combine(keys, values):array
array_count_values(array):array
array_diff(array, ...arrays?):array
array_diff_assoc(array, ...arrays?):array
array_diff_key(array, ...arrays?):array
array_diff_uassoc(array, ...rest?):array
array_diff_ukey(array, ...rest?):array
array_fill(start_index, count, value):array
array_fill_keys(keys, value):array
array_filter(array, callback?, mode?):array
array_find(array, callback):mixed
array_find_key(array, callback):mixed
array_flip(array):array
array_intersect(array, ...arrays?):array
array_intersect_assoc(array, ...arrays?):array
array_intersect_key(array, ...arrays?):array
array_intersect_uassoc(array, ...rest?):array
array_intersect_ukey(array, ...rest?):array
array_is_list(array):bool
array_key_exists(key, array):bool
array_key_first(array):string|int|null
array_key_last(array):string|int|null
array_keys(array, filter_value?, strict?):array
array_map(callback, array, ...arrays?):array
array_merge(...arrays?):array
array_merge_recursive(...arrays?):array
array_multisort(&array, [&...rest]):bool
array_pad(array, length, value):array
array_pop(&array):mixed
array_product(array):int|float
array_push(&array, ...values?):int
array_rand(array, num?):array|string|int
array_reduce(array, callback, initial?):mixed
array_replace(array, ...replacements?):array
array_replace_recursive(array, ...replacements?):array
array_reverse(array, preserve_keys?):array
array_search(needle, haystack, strict?):string|int|false
array_shift(&array):mixed
array_slice(array, offset, length?, preserve_keys?):array
array_splice(&array, offset, length?, replacement?):array
array_sum(array):int|float
array_udiff(array, ...rest?):array
array_udiff_assoc(array, ...rest?):array
array_udiff_uassoc(array, ...rest?):array
array_uintersect(array, ...rest?):array
array_uintersect_assoc(array, ...rest?):array
array_uintersect_uassoc(array, ...rest?):array
array_unique(array, flags?):array
array_unshift(&array, ...values?):int
array_values(array):array
array_walk(&array, callback, arg?):true
array_walk_recursive(&array, callback, arg?):true
arsort(&array, flags?):true
asin(num):float
asinh(num):float
asort(&array, flags?):true
assert(assertion, description?):bool
atan(num):float
atan2(y, x):float
atanh(num):float
base64_decode(string, strict?):string|false
base64_encode(string):string
base_convert(num, from_base, to_base):string
basename(path, suffix?):string
bcadd(num1, num2, scale?):string
bcceil(num):string
bccomp(num1, num2, scale?):int
bcdiv(num1, num2, scale?):string
bcdivmod(num1, num2, scale?):array
bcfloor(num):string
bcmod(num1, num2, scale?):string
bcmul(num1, num2, scale?):string
bcpow(num, exponent, scale?):string
bcpowmod(num, exponent, modulus, scale?):string
bcround(num, precision?, mode?):string
bcscale(scale?):int
bcsqrt(num, scale?):string
bcsub(num1, num2, scale?):string
bin2hex(string):string
bindec(binary_string):int|float
boolval(value):bool
call_user_func(callback, ...args?):mixed
call_user_func_array(callback, args):mixed
ceil(num):float
chdir(directory):bool
checkdate(month, day, year):bool
chmod(filename, permissions):bool
chop(string, characters?):string
chr(codepoint):string
chunk_split(string, length?, separator?):string
class_alias(class, alias, autoload?):bool
class_exists(class, autoload?):bool
class_implements(object_or_class, autoload?):array|false
class_parents(object_or_class, autoload?):array|false
class_uses(object_or_class, autoload?):array|false
clearstatcache(clear_realpath_cache?, filename?):void
closedir(dir_handle?):void
compact(var_name, ...var_names?):array
constant(name):mixed
convert_uudecode(string):string|false
convert_uuencode(string):string
copy(from, to, context?):bool
cos(num):float
cosh(num):float
count(value, mode?):int
count_chars(string, mode?):array|string
crc32(string):int
crypt(string, salt):string
ctype_alnum(text):bool
ctype_alpha(text):bool
ctype_cntrl(text):bool
ctype_digit(text):bool
ctype_graph(text):bool
ctype_lower(text):bool
ctype_print(text):bool
ctype_punct(text):bool
ctype_space(text):bool
ctype_upper(text):bool
ctype_xdigit(text):bool
current(array):mixed
date(format, timestamp?):string
date_add(object, interval):DateTime
date_create(datetime?, timezone?):DateTime|false
date_create_from_format(format, datetime, timezone?):DateTime|false
date_create_immutable(datetime?, timezone?):DateTimeImmutable|false
date_create_immutable_from_format(format, datetime, timezone?):DateTimeImmutable|false
date_date_set(object, year, month, day):DateTime
date_default_timezone_get():string
date_default_timezone_set(timezoneId):bool
date_diff(baseObject, targetObject, absolute?):DateInterval
date_format(object, format):string
date_get_last_errors():array|false
date_interval_create_from_date_string(datetime):DateInterval|false
date_interval_format(object, format):string
date_isodate_set(object, year, week, dayOfWeek?):DateTime
date_modify(object, modifier):DateTime|false
date_offset_get(object):int
date_parse(datetime):array
date_parse_from_format(format, datetime):array
date_sub(object, interval):DateTime
date_sun_info(timestamp, latitude, longitude):array
date_time_set(object, hour, minute, second?, microsecond?):DateTime
date_timestamp_get(object):int
date_timestamp_set(object, timestamp):DateTime
date_timezone_get(object):DateTimeZone|false
date_timezone_set(object, timezone):DateTime
debug_backtrace(options?, limit?):array
debug_print_backtrace(options?, limit?):void
debug_zval_dump(value, ...values?):void
decbin(num):string
dechex(num):string
decoct(num):string
define(constant_name, value, case_insensitive?):bool
defined(constant_name):bool
deg2rad(num):float
die(status?):never
dir(directory, context?):Directory|false
dirname(path, levels?):string
diskfreespace(directory):float|false
doubleval(value):float
easter_date(year?, mode?):int
easter_days(year?, mode?):int
end(&array):mixed
enum_exists(enum, autoload?):bool
error_clear_last():void
error_get_last():?array
error_log(message, message_type?, destination?, additional_headers?):bool
error_reporting(error_level?):int
escapeshellarg(arg):string
escapeshellcmd(command):string
exit(status?):never
exp(num):float
explode(separator, string, limit?):array
expm1(num):float
extension_loaded(extension):bool
extract(&array, flags?, prefix?):int
fclose(stream):bool
fdatasync(stream):bool
fdiv(num1, num2):float
feof(stream):bool
fflush(stream):bool
fgetc(stream):string|false
fgetcsv(stream, length?, separator?, enclosure?, escape?):array|false
fgets(stream, length?):string|false
file(filename, flags?, context?):array|false
file_exists(filename):bool
file_get_contents(filename, use_include_path?, context?, offset?, length?):string|false
file_put_contents(filename, data, flags?, context?):int|false
fileatime(filename):int|false
filectime(filename):int|false
filegroup(filename):int|false
fileinode(filename):int|false
filemtime(filename):int|false
fileowner(filename):int|false
fileperms(filename):int|false
filesize(filename):int|false
filetype(filename):string|false
filter_has_var(input_type, var_name):bool
filter_id(name):int|false
filter_input(type, var_name, filter?, options?):mixed
filter_input_array(type, options?, add_empty?):array|false|null
filter_list():array
filter_var(value, filter?, options?):mixed
filter_var_array(array, options?, add_empty?):array|false|null
floatval(value):float
flock(stream, operation, &would_block?):bool
floor(num):float
flush():void
fmod(num1, num2):float
fopen(filename, mode, use_include_path?, context?)
fpassthru(stream):int
fpow(num, exponent):float
fprintf(stream, format, ...values?):int
fputcsv(stream, fields, separator?, enclosure?, escape?, eol?):int|false
fputs(stream, data, length?):int|false
fread(stream, length):string|false
fscanf(stream, format, [&...vars]):array|int|false|null
fseek(stream, offset, whence?):int
fstat(stream):array|false
fsync(stream):bool
ftell(stream):int|false
ftruncate(stream, size):bool
func_get_arg(position):mixed
func_get_args():array
func_num_args():int
function_exists(function):bool
fwrite(stream, data, length?):int|false
get_browser(user_agent?, return_array?):object|array|false
get_called_class():string
get_class(object?):string
get_class_methods(object_or_class):array
get_class_vars(class):array
get_current_user():string
get_debug_type(value):string
get_declared_classes():array
get_declared_interfaces():array
get_declared_traits():array
get_defined_constants(categorize?):array
get_defined_functions(exclude_disabled?):array
get_defined_vars():array
get_extension_funcs(extension):array|false
get_headers(url, associative?, context?):array|false
get_html_translation_table(table?, flags?, encoding?):array
get_include_path():string|false
get_included_files():array
get_loaded_extensions(zend_extensions?):array
get_meta_tags(filename, use_include_path?):array|false
get_object_vars(object):array
get_parent_class(object_or_class?):string|false
get_required_files():array
getcwd():string|false
getdate(timestamp?):array
getenv(name?, local_only?):array|string|false
getlastmod():int|false
getmypid():int|false
getopt(short_options, long_options?, &rest_index?):array|false
getrandmax():int
gettimeofday(as_float?):array|float
gettype(value):string
glob(pattern, flags?):array|false
gmdate(format, timestamp?):string
gmmktime(hour, minute?, second?, month?, day?, year?):int|false
hash(algo, data, binary?, options?):string
hash_algos():array
hash_copy(context):HashContext
hash_equals(known_string, user_string):bool
hash_file(algo, filename, binary?, options?):string|false
hash_final(context, binary?):string
hash_hkdf(algo, key, length?, info?, salt?):string
hash_hmac(algo, data, key, binary?):string
hash_hmac_algos():array
hash_hmac_file(algo, filename, key, binary?):string|false
hash_init(algo, flags?, key?, options?):HashContext
hash_pbkdf2(algo, password, salt, iterations, length?, binary?, options?):string
hash_update(context, data):true
hash_update_file(context, filename, stream_context?):bool
hash_update_stream(context, stream, length?):int
header(header, replace?, response_code?):void
header_register_callback(callback):bool
header_remove(name?):void
headers_list():array
headers_sent(&filename?, &line?):bool
hebrev(string, max_chars_per_line?):string
hex2bin(string):string|false
hexdec(hex_string):int|float
hrtime(as_number?):array|int|float|false
html_entity_decode(string, flags?, encoding?):string
htmlentities(string, flags?, encoding?, double_encode?):string
htmlspecialchars(string, flags?, encoding?, double_encode?):string
htmlspecialchars_decode(string, flags?):string
http_build_query(data, numeric_prefix?, arg_separator?, encoding_type?):string
http_clear_last_response_headers():void
http_get_last_response_headers():?array
http_response_code(response_code?):int|bool
hypot(x, y):float
idate(format, timestamp?):int|false
implode(separator, array?):string
in_array(needle, haystack, strict?):bool
ini_alter(option, value):string|false
ini_get(option):string|false
ini_get_all(extension?, details?):array|false
ini_parse_quantity(shorthand):int
ini_restore(option):void
ini_set(option, value):string|false
intdiv(num1, num2):int
interface_exists(interface, autoload?):bool
intval(value, base?):int
is_a(object_or_class, class, allow_string?):bool
is_array(value):bool
is_bool(value):bool
is_callable(value, syntax_only?, &callable_name?):bool
is_countable(value):bool
is_dir(filename):bool
is_double(value):bool
is_executable(filename):bool
is_file(filename):bool
is_finite(num):bool
is_float(value):bool
is_infinite(num):bool
is_int(value):bool
is_integer(value):bool
is_iterable(value):bool
is_link(filename):bool
is_long(value):bool
is_nan(num):bool
is_null(value):bool
is_numeric(value):bool
is_object(value):bool
is_readable(filename):bool
is_resource(value):bool
is_scalar(value):bool
is_string(value):bool
is_subclass_of(object_or_class, class, allow_string?):bool
is_writable(filename):bool
is_writeable(filename):bool
iterator_apply(iterator, callback, args?):int
iterator_count(iterator):int
iterator_to_array(iterator, preserve_keys?):array
join(separator, array?):string
json_decode(json, associative?, depth?, flags?):mixed
json_encode(value, flags?, depth?):string|false
json_last_error():int
json_last_error_msg():string
json_validate(json, depth?, flags?):bool
key(array):string|int|null
key_exists(key, array):bool
krsort(&array, flags?):true
ksort(&array, flags?):true
lcfirst(string):string
levenshtein(string1, string2, insertion_cost?, replacement_cost?, deletion_cost?):int
linkinfo(path):int|false
localeconv():array
localtime(timestamp?, associative?):array
log(num, base?):float
log10(num):float
log1p(num):float
lstat(filename):array|false
ltrim(string, characters?):string
max(value, ...values?):mixed
mb_check_encoding(value?, encoding?):bool
mb_chr(codepoint, encoding?):string|false
mb_convert_case(string, mode, encoding?):string
mb_convert_encoding(string, to_encoding, from_encoding?):array|string|false
mb_convert_kana(string, mode?, encoding?):string
mb_convert_variables(to_encoding, from_encoding, &var, [&...vars]):string|false
mb_detect_encoding(string, encodings?, strict?):string|false
mb_detect_order(encoding?):array|bool
mb_encoding_aliases(encoding):array
mb_get_info(type?):array|string|int|false|null
mb_internal_encoding(encoding?):string|bool
mb_language(language?):string|bool
mb_lcfirst(string, encoding?):string
mb_list_encodings():array
mb_ltrim(string, characters?, encoding?):string
mb_ord(string, encoding?):int|false
mb_output_handler(string, status):string
mb_parse_str(string, &result):bool
mb_rtrim(string, characters?, encoding?):string
mb_scrub(string, encoding?):string
mb_str_pad(string, length, pad_string?, pad_type?, encoding?):string
mb_str_split(string, length?, encoding?):array
mb_strcut(string, start, length?, encoding?):string
mb_strimwidth(string, start, width, trim_marker?, encoding?):string
mb_stripos(haystack, needle, offset?, encoding?):int|false
mb_stristr(haystack, needle, before_needle?, encoding?):string|false
mb_strlen(string, encoding?):int
mb_strpos(haystack, needle, offset?, encoding?):int|false
mb_strrchr(haystack, needle, before_needle?, encoding?):string|false
mb_strrichr(haystack, needle, before_needle?, encoding?):string|false
mb_strripos(haystack, needle, offset?, encoding?):int|false
mb_strrpos(haystack, needle, offset?, encoding?):int|false
mb_strstr(haystack, needle, before_needle?, encoding?):string|false
mb_strtolower(string, encoding?):string
mb_strtoupper(string, encoding?):string
mb_strwidth(string, encoding?):int
mb_substr(string, start, length?, encoding?):string
mb_substr_count(haystack, needle, encoding?):int
mb_trim(string, characters?, encoding?):string
mb_ucfirst(string, encoding?):string
md5(string, binary?):string
md5_file(filename, binary?):string|false
memory_get_peak_usage(real_usage?):int
memory_get_usage(real_usage?):int
memory_reset_peak_usage():void
metaphone(string, max_phonemes?):string
method_exists(object_or_class, method):bool
microtime(as_float?):string|float
min(value, ...values?):mixed
mkdir(directory, permissions?, recursive?, context?):bool
mktime(hour, minute?, second?, month?, day?, year?):int|false
move_uploaded_file(from, to):bool
mt_getrandmax():int
mt_rand(min?, max?):int
mt_srand(seed?, mode?):void
natcasesort(&array):true
natsort(&array):true
next(&array):mixed
nl2br(string, use_xhtml?):string
nl_langinfo(item):string|false
number_format(num, decimals?, decimal_separator?, thousands_separator?):string
ob_end_clean():bool
ob_end_flush():bool
ob_get_clean():string|false
ob_start(callback?, chunk_size?, flags?):bool
octdec(octal_string):int|float
opendir(directory, context?)
ord(character):int
pack(format, ...values?):string
parse_ini_file(filename, process_sections?, scanner_mode?):array|false
parse_ini_string(ini_string, process_sections?, scanner_mode?):array|false
parse_str(string, &result):void
parse_url(url, component?):array|string|int|false|null
password_algos():array
password_get_info(hash):array
password_hash(password, algo, options?):string
password_needs_rehash(hash, algo, options?):bool
password_verify(password, hash):bool
pathinfo(path, flags?):array|string
pdo_drivers():array
php_sapi_name():string|false
php_uname(mode?):string
phpinfo(flags?):true
phpversion(extension?):string|false
pi():float
pos(array):mixed
pow(num, exponent):object|int|float
preg_filter(pattern, replacement, subject, limit?, &count?):array|string|null
preg_grep(pattern, array, flags?):array|false
preg_last_error():int
preg_last_error_msg():string
preg_match(pattern, subject, &matches?, flags?, offset?):int|false
preg_match_all(pattern, subject, &matches?, flags?, offset?):int|false
preg_quote(str, delimiter?):string
preg_replace(pattern, replacement, subject, limit?, &count?):array|string|null
preg_replace_callback(pattern, callback, subject, limit?, &count?, flags?):array|string|null
preg_replace_callback_array(pattern, subject, limit?, &count?, flags?):array|string|null
preg_split(pattern, subject, limit?, flags?):array|false
prev(&array):mixed
print_r(value, return?):string|true
printf(format, ...values?):int
property_exists(object_or_class, property):bool
putenv(assignment):bool
quoted_printable_decode(string):string
quoted_printable_encode(string):string
quotemeta(string):string
rad2deg(num):float
rand(min?, max?):int
random_bytes(length):string
random_int(min, max):int
range(start, end, step?):array
rawurldecode(string):string
rawurlencode(string):string
readdir(dir_handle?):string|false
readfile(filename, use_include_path?, context?):int|false
readline(prompt?):string|false
readline_add_history(prompt):true
realpath(path):string|false
register_shutdown_function(callback, ...args?):void
rename(from, to, context?):bool
request_parse_body(options?):array
reset(&array):mixed
restore_error_handler():true
restore_exception_handler():true
rewind(stream):bool
rewinddir(dir_handle?):void
rmdir(directory, context?):bool
round(num, precision?, mode?):float
rsort(&array, flags?):true
rtrim(string, characters?):string
scandir(directory, sorting_order?, context?):array|false
serialize(value):string
session_abort():bool
session_cache_expire(value?):int|false
session_cache_limiter(value?):string|false
session_commit():bool
session_create_id(prefix?):string|false
session_decode(data):bool
session_destroy():bool
session_encode():string|false
session_gc():int|false
session_get_cookie_params():array
session_id(id?):string|false
session_module_name(module?):string|false
session_name(name?):string|false
session_regenerate_id(delete_old_session?):bool
session_register_shutdown():void
session_reset():bool
session_save_path(path?):string|false
session_set_cookie_params(lifetime_or_options, path?, domain?, secure?, httponly?):bool
session_set_save_handler(open, close?, read?, write?, destroy?, gc?, create_sid?, validate_sid?, update_timestamp?):bool
session_start(options?):bool
session_status():int
session_unset():bool
session_write_close():bool
set_error_handler(callback, error_levels?)
set_exception_handler(callback)
set_file_buffer(stream, size):int
set_include_path(include_path):string|false
setcookie(name, value?, expires_or_options?, path?, domain?, secure?, httponly?):bool
setlocale(category, locales, ...rest?):string|false
setrawcookie(name, value?, expires_or_options?, path?, domain?, secure?, httponly?):bool
settype(&var, type):bool
sha1(string, binary?):string
sha1_file(filename, binary?):string|false
show_source(filename, return?):string|bool
shuffle(&array):true
similar_text(string1, string2, &percent?):int
sin(num):float
sinh(num):float
sizeof(value, mode?):int
sleep(seconds):int
socket_get_status(stream):array
socket_set_blocking(stream, enable):bool
socket_set_timeout(stream, seconds, microseconds?):bool
sort(&array, flags?):true
soundex(string):string
sprintf(format, ...values?):string
sqrt(num):float
srand(seed?, mode?):void
sscanf(string, format, [&...vars]):array|int|null
stat(filename):array|false
str_contains(haystack, needle):bool
str_decrement(string):string
str_ends_with(haystack, needle):bool
str_getcsv(string, separator?, enclosure?, escape?):array
str_increment(string):string
str_ireplace(search, replace, subject, &count?):array|string
str_pad(string, length, pad_string?, pad_type?):string
str_repeat(string, times):string
str_replace(search, replace, subject, &count?):array|string
str_rot13(string):string
str_shuffle(string):string
str_split(string, length?):array
str_starts_with(haystack, needle):bool
str_word_count(string, format?, characters?):array|int
strcasecmp(string1, string2):int
strchr(haystack, needle, before_needle?):string|false
strcmp(string1, string2):int
strcoll(string1, string2):int
strcspn(string, characters, offset?, length?):int
strip_tags(string, allowed_tags?):string
stripcslashes(string):string
stripos(haystack, needle, offset?):int|false
stripslashes(string):string
stristr(haystack, needle, before_needle?):string|false
strlen(string):int
strnatcasecmp(string1, string2):int
strnatcmp(string1, string2):int
strncasecmp(string1, string2, length):int
strncmp(string1, string2, length):int
strpbrk(string, characters):string|false
strpos(haystack, needle, offset?):int|false
strrchr(haystack, needle, before_needle?):string|false
strrev(string):string
strripos(haystack, needle, offset?):int|false
strrpos(haystack, needle, offset?):int|false
strspn(string, characters, offset?, length?):int
strstr(haystack, needle, before_needle?):string|false
strtok(string, token?):string|false
strtolower(string):string
strtotime(datetime, baseTimestamp?):int|false
strtoupper(string):string
strtr(string, from, to?):string
strval(value):string
substr(string, offset, length?):string
substr_compare(haystack, needle, offset, length?, case_insensitive?):int
substr_count(haystack, needle, offset?, length?):int
substr_replace(string, replace, offset, length?):array|string
sys_get_temp_dir():string
tan(num):float
tanh(num):float
tempnam(directory, prefix):string|false
time():int
time_nanosleep(seconds, nanoseconds):array|bool
time_sleep_until(timestamp):bool
timezone_abbreviations_list():array
timezone_identifiers_list(timezoneGroup?, countryCode?):array
timezone_location_get(object):array|false
timezone_name_from_abbr(abbr, utcOffset?, isDST?):string|false
timezone_name_get(object):string
timezone_offset_get(object, datetime):int
timezone_open(timezone):DateTimeZone|false
timezone_transitions_get(object, timestampBegin?, timestampEnd?):array|false
timezone_version_get():string
tmpfile()
touch(filename, mtime?, atime?):bool
trait_exists(trait, autoload?):bool
trigger_error(message, error_level?):true
trim(string, characters?):string
uasort(&array, callback):true
ucfirst(string):string
ucwords(string, separators?):string
uksort(&array, callback):true
uniqid(prefix?, more_entropy?):string
unlink(filename, context?):bool
unpack(format, string, offset?):array|false
unserialize(data, options?):mixed
urldecode(string):string
urlencode(string):string
user_error(message, error_level?):true
usleep(microseconds):void
usort(&array, callback):true
var_dump(value, ...values?):void
var_export(value, return?):?string
version_compare(version1, version2, operator?):int|bool
vfprintf(stream, format, values):int
vprintf(format, values):int
vsprintf(format, values):string
wordwrap(string, width?, break?, cut_long_words?):string`;
export const METHODS = `::connect(dsn, username?, password?, options?)
->beginTransaction()
->commit()
->errorCode()
->errorInfo()
->exec(statement)
->getAttribute(attribute)
::getAvailableDrivers()
->inTransaction()
->lastInsertId(name?)
->prepare(query, options?)
->query(query, fetchMode?, ...fetchModeArgs?)
->quote(string, type?)
->rollBack()
->setAttribute(attribute, value)
->bindColumn(column, var, type?, maxLength?, driverOptions?)
->bindParam(param, var, type?, maxLength?, driverOptions?)
->bindValue(param, value, type?)
->closeCursor()
->columnCount()
->debugDumpParams()
->execute(params?)
->fetch(mode?, cursorOrientation?, cursorOffset?)
->fetchAll(mode?, ...args?)
->fetchColumn(column?)
->fetchObject(class?, constructorArgs?)
->getColumnMeta(column)
->nextRowset()
->rowCount()
->setFetchMode(mode, ...args?)
->getIterator()
::createFromFormat(format, datetime, timezone?)
::createFromTimestamp(timestamp)
::getLastErrors()
->format(format)
->getTimezone()
->getOffset()
->getTimestamp()
->getMicrosecond()
->diff(targetObject, absolute?)
->modify(modifier)
->add(interval)
->sub(interval)
->setTimezone(timezone)
->setTime(hour, minute, second?, microsecond?)
->setDate(year, month, day)
->setISODate(year, week, dayOfWeek?)
->setTimestamp(timestamp)
->setMicrosecond(microsecond)
::createFromMutable(object)
::createFromInterface(object)
::createFromImmutable(object)
::createFromDateString(datetime)
->getName()
->getTransitions(timestampBegin?, timestampEnd?)
->getLocation()
::listAbbreviations()
::listIdentifiers(timezoneGroup?, countryCode?)
->getMessage()
->getCode()
->getFile()
->getLine()
->getTrace()
->getPrevious()
->getTraceAsString()
->offsetExists(key)
->offsetGet(key)
->offsetSet(key, value)
->offsetUnset(key)
->append(value)
->getArrayCopy()
->count()
->getFlags()
->setFlags(flags)
->asort(flags?)
->ksort(flags?)
->uasort(callback)
->uksort(callback)
->natsort()
->natcasesort()
->unserialize(data)
->serialize()
->exchangeArray(array)
->setIteratorClass(iteratorClass)
->getIteratorClass()
->attach(object, info?)
->detach(object)
->contains(object)
->addAll(storage)
->removeAll(storage)
->removeAllExcept(storage)
->getInfo()
->setInfo(info)
->rewind()
->valid()
->key()
->current()
->next()
->seek(offset)
->getHash(object)
->enqueue(value)
->dequeue()
->pop()
->shift()
->push(value)
->unshift(value)
->top()
->bottom()
->isEmpty()
->setIteratorMode(mode)
->getIteratorMode()
->prev()
->compare(priority1, priority2)
->insert(value, priority)
->setExtractFlags(flags)
->extract()
->recoverFromCorruption()
->isCorrupted()
->getExtractFlags()
->eof()
->fgets()
->fread(length)
->fgetcsv(separator?, enclosure?, escape?)
->fputcsv(fields, separator?, enclosure?, escape?, eol?)
->setCsvControl(separator?, enclosure?, escape?)
->getCsvControl()
->flock(operation, wouldBlock?)
->fflush()
->ftell()
->fseek(offset, whence?)
->fgetc()
->fpassthru()
->fscanf(format, ...vars?)
->fwrite(data, length?)
->fstat()
->ftruncate(size)
->setMaxLineLen(maxLength)
->getMaxLineLen()
->hasChildren()
->getChildren()
->getCurrentLine()
->getPath()
->getFilename()
->getExtension()
->getBasename(suffix?)
->getPathname()
->getPerms()
->getInode()
->getSize()
->getOwner()
->getGroup()
->getATime()
->getMTime()
->getCTime()
->getType()
->isWritable()
->isReadable()
->isExecutable()
->isFile()
->isDir()
->isLink()
->getLinkTarget()
->getRealPath()
->getFileInfo(class?)
->getPathInfo(class?)
->openFile(mode?, useIncludePath?, context?)
->setFileClass(class?)
->setInfoClass(class?)
->open(filename, flags?, encryptionKey?)
->close()
::version()
->lastInsertRowID()
->lastErrorCode()
->lastExtendedErrorCode()
->lastErrorMsg()
->changes()
->busyTimeout(milliseconds)
->backup(destination, sourceDatabase?, destinationDatabase?)
::escapeString(string)
->querySingle(query, entireRow?)
->createFunction(name, callback, argCount?, flags?)
->createAggregate(name, stepCallback, finalCallback, argCount?)
->createCollation(name, callback)
->openBlob(table, column, rowid, database?, flags?)
->enableExceptions(enable?)
->enableExtendedResultCodes(enable?)
->setAuthorizer(callback)
->clear()
->getSQL(expand?)
->paramCount()
->readOnly()
->reset()
->numColumns()
->columnName(column)
->columnType(column)
->fetchArray(mode?)
->finalize()
::bind(closure, newThis, newScope?)
->bindTo(newThis, newScope?)
->call(newThis, ...args?)
::fromCallable(callback)
->send(value)
->throw(exception)
->getReturn()
->nextInt()
->nextFloat()
->getFloat(min, max, boundary?)
->getInt(min, max)
->getBytes(length)
->getBytesFromString(string, length)
->shuffleArray(array)
->shuffleBytes(bytes)
->pickArrayKeys(array, num)
->isInternal()
->isUserDefined()
->isAnonymous()
->isInstantiable()
->isCloneable()
->getFileName()
->getStartLine()
->getEndLine()
->getDocComment()
->getConstructor()
->hasMethod(name)
->getMethod(name)
->getMethods(filter?)
->hasProperty(name)
->getProperty(name)
->getProperties(filter?)
->hasConstant(name)
->getConstants(filter?)
->getReflectionConstants(filter?)
->getConstant(name)
->getReflectionConstant(name)
->getInterfaces()
->getInterfaceNames()
->isInterface()
->getTraits()
->getTraitNames()
->getTraitAliases()
->isTrait()
->isEnum()
->isAbstract()
->isFinal()
->isReadOnly()
->getModifiers()
->isInstance(object)
->newInstance(...args?)
->newInstanceWithoutConstructor()
->newInstanceArgs(args?)
->newLazyGhost(initializer, options?)
->newLazyProxy(factory, options?)
->resetAsLazyGhost(object, initializer, options?)
->resetAsLazyProxy(object, factory, options?)
->initializeLazyObject(object)
->isUninitializedLazyObject(object)
->markLazyObjectAsInitialized(object)
->getLazyInitializer(object)
->getParentClass()
->isSubclassOf(class)
->getStaticProperties()
->getStaticPropertyValue(name, default?)
->setStaticPropertyValue(name, value)
->getDefaultProperties()
->isIterable()
->isIterateable()
->implementsInterface(interface)
->getExtensionName()
->inNamespace()
->getNamespaceName()
->getShortName()
->getAttributes(name?, flags?)`;
export const CLASSES = `Exception ErrorException Error ParseError TypeError ArgumentCountError ValueError ArithmeticError DivisionByZeroError UnhandledMatchError Closure Generator WeakMap stdClass DateTime DateTimeImmutable DateTimeZone DateInterval DatePeriod DateError DateObjectError DateRangeError DateException DateInvalidTimeZoneException DateInvalidOperationException DateMalformedStringException DateMalformedIntervalStringException DateMalformedPeriodStringException SQLite3Exception SQLite3 SQLite3Stmt SQLite3Result JsonException LogicException BadFunctionCallException BadMethodCallException DomainException InvalidArgumentException LengthException OutOfRangeException RuntimeException OutOfBoundsException OverflowException RangeException UnderflowException UnexpectedValueException IteratorIterator FilterIterator CallbackFilterIterator LimitIterator EmptyIterator ArrayObject ArrayIterator SplFileInfo DirectoryIterator SplFileObject SplDoublyLinkedList SplQueue SplStack SplHeap SplMinHeap SplMaxHeap SplPriorityQueue SplFixedArray SplObjectStorage PDOException PDO PDOStatement Pdo\Sqlite Random\RandomException Random\Randomizer ReflectionClass AssertionError RoundingMode PhpToken`;
