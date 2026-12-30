// Package tls only has the names that net/http needs. There are no encrypted connections in CodeTakhti.
package tls

import (
	"context"
	"crypto/x509"
	"errors"
	"net"
)

const (
	VersionTLS12 = 0x0303
	VersionTLS13 = 0x0304

	TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256 uint16 = 0xc02f
)

var errNone = errors.New("tls: encrypted connections are not available in CodeTakhti")

type ClientSessionCache interface{}

type Certificate struct {
	Certificate [][]byte
	PrivateKey  any
	Leaf        *x509.Certificate
}

type ClientHelloInfo struct {
	ServerName      string
	SupportedProtos []string
	Conn            net.Conn
}

type Config struct {
	Certificates         []Certificate
	GetCertificate       func(*ClientHelloInfo) (*Certificate, error)
	GetConfigForClient   func(*ClientHelloInfo) (*Config, error)
	RootCAs              *x509.CertPool
	ClientCAs            *x509.CertPool
	NextProtos           []string
	ServerName           string
	InsecureSkipVerify   bool
	MinVersion           uint16
	MaxVersion           uint16
	CipherSuites         []uint16
	ClientSessionCache   ClientSessionCache
	EncryptedClientHelloConfigList []byte
}

func (c *Config) Clone() *Config {
	if c == nil {
		return nil
	}
	d := *c
	return &d
}

type ConnectionState struct {
	Version                    uint16
	HandshakeComplete          bool
	DidResume                  bool
	CipherSuite                uint16
	NegotiatedProtocol         string
	NegotiatedProtocolIsMutual bool
	ServerName                 string
	PeerCertificates           []*x509.Certificate
	VerifiedChains             [][]*x509.Certificate
}

type RecordHeaderError struct {
	Msg          string
	RecordHeader [5]byte
	Conn         net.Conn
}

func (e RecordHeaderError) Error() string { return "tls: " + e.Msg }

type Conn struct {
	net.Conn
}

func (c *Conn) NetConn() net.Conn                          { return c.Conn }
func (c *Conn) Handshake() error                           { return errNone }
func (c *Conn) HandshakeContext(ctx context.Context) error { return errNone }
func (c *Conn) ConnectionState() ConnectionState           { return ConnectionState{} }
func (c *Conn) VerifyHostname(host string) error           { return errNone }
func (c *Conn) CloseWrite() error                          { return errNone }

func Client(conn net.Conn, config *Config) *Conn { return &Conn{conn} }
func Server(conn net.Conn, config *Config) *Conn { return &Conn{conn} }

type listener struct{ net.Listener }

func (l listener) Accept() (net.Conn, error) { return nil, errNone }

func NewListener(inner net.Listener, config *Config) net.Listener { return listener{inner} }

func LoadX509KeyPair(certFile, keyFile string) (Certificate, error) { return Certificate{}, errNone }
func X509KeyPair(certPEMBlock, keyPEMBlock []byte) (Certificate, error) {
	return Certificate{}, errNone
}
