// The debug information leaves out the functions of the library. It is read much faster then, and
// the steps go through your own functions only.
#pragma once
#include <__config>
#undef _LIBCPP_HIDE_FROM_ABI
#define _LIBCPP_HIDE_FROM_ABI                                                                                          \
  _LIBCPP_HIDDEN _LIBCPP_EXCLUDE_FROM_EXPLICIT_INSTANTIATION __attribute__((__nodebug__))                              \
  __attribute__((__abi_tag__(_LIBCPP_TOSTRING(_LIBCPP_ODR_SIGNATURE))))
#undef _LIBCPP_HIDE_FROM_ABI_VIRTUAL
#define _LIBCPP_HIDE_FROM_ABI_VIRTUAL _LIBCPP_HIDDEN _LIBCPP_EXCLUDE_FROM_EXPLICIT_INSTANTIATION __attribute__((__nodebug__))
