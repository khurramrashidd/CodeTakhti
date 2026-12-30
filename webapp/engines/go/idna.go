// Package idna leaves ordinary host names as they are. Names with other letters need tables that are not here.
package idna

import (
	"errors"
	"strings"
)

type Profile struct{}

var Lookup = &Profile{}
var Punycode = &Profile{}

func (p *Profile) ToASCII(s string) (string, error) {
	for i := 0; i < len(s); i++ {
		if s[i] >= 0x80 {
			return s, errors.New("idna: only plain host names are available")
		}
	}
	return strings.ToLower(s), nil
}

func (p *Profile) ToUnicode(s string) (string, error) { return s, nil }
func ToASCII(s string) (string, error)               { return Punycode.ToASCII(s) }
func ToUnicode(s string) (string, error)             { return s, nil }
