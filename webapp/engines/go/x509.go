// Package x509 only has the names that net/http needs.
package x509

import "errors"

type Certificate struct {
	Raw      []byte
	DNSNames []string
}

type CertPool struct{}

func NewCertPool() *CertPool                    { return &CertPool{} }
func (p *CertPool) AddCert(cert *Certificate)   {}
func (p *CertPool) AppendCertsFromPEM(b []byte) bool { return false }

func ParseCertificate(der []byte) (*Certificate, error) {
	return nil, errors.New("x509: certificates are not available in CodeTakhti")
}
