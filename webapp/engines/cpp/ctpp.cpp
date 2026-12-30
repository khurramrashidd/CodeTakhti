// Linked into every C++ program that runs in CodeTakhti. It reports what a real terminal would
// print when an exception is not caught, or when a check inside the standard library fails.
#include <cstdarg>
#include <cstdio>
#include <cstdlib>
#include <cxxabi.h>
#include <exception>
#include <string>
#include <typeinfo>

#define CT(name) __attribute__((import_module("ct"), import_name(name)))
extern "C" {
CT("uncaught") void __ct_uncaught(const char *type, const char *what);
CT("throwing") void __ct_throwing(void);
CT("check") void __ct_check(const char *message);

static const char *plain(const std::type_info *t) {
    int bad = 0;
    char *s = t ? abi::__cxa_demangle(t->name(), nullptr, nullptr, &bad) : nullptr;
    return s && !bad ? s : "an unknown type";
}

int __real___main_void(void);
int __wrap___main_void(void) {
    try {
        return __real___main_void();
    } catch (const std::exception &e) {
        __ct_uncaught(plain(&typeid(e)), e.what());
    } catch (const std::string &s) {
        __ct_uncaught("std::string", s.c_str());
    } catch (const char *s) {
        __ct_uncaught("const char*", s ? s : "");
    } catch (int n) {
        __ct_uncaught("int", std::to_string(n).c_str());
    } catch (...) {
        __ct_uncaught(plain(abi::__cxa_current_exception_type()), "");
    }
    return 1;
}

[[noreturn]] void __real___cxa_throw(void *object, std::type_info *type, void (*destroy)(void *));
[[noreturn]] void __wrap___cxa_throw(void *object, std::type_info *type, void (*destroy)(void *)) {
    __ct_throwing(); // remembers the line
    __real___cxa_throw(object, type, destroy);
}
}

_LIBCPP_BEGIN_NAMESPACE_STD
[[noreturn]] void __libcpp_verbose_abort(const char *format, ...) noexcept {
    char text[600];
    va_list list;
    va_start(list, format);
    vsnprintf(text, sizeof text, format, list);
    va_end(list);
    __ct_check(text);
    abort();
}
_LIBCPP_END_NAMESPACE_STD
