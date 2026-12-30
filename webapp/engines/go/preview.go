//go:build wasip1

package net

import (
	"io"
	"os"
	"syscall"
)

// Descriptor 4 (3 is the disk) is a socket on which the app hands over the requests of its preview.
const previewFD = 4

var previewOnce bool

// fromPreview forwards the connections of the app to a listener of the program.
func fromPreview(fd *netFD, laddr sockaddr) {
	tcp, ok := laddr.(*TCPAddr)
	if !ok || tcp.Port == 0 || previewOnce {
		return
	}
	if kind, err := fd_fdstat_get_type(previewFD); err != nil || kind != syscall.FILETYPE_SOCKET_STREAM {
		return
	}
	host, err := FileListener(os.NewFile(previewFD, "preview"))
	if err != nil {
		return
	}
	previewOnce = true
	port := tcp.Port
	go func() {
		for {
			from, err := host.Accept()
			if err != nil {
				return
			}
			go func() {
				defer from.Close()
				to, err := Dial("tcp", JoinHostPort("127.0.0.1", itoa(port)))
				if err != nil {
					return
				}
				defer to.Close()
				go io.Copy(to, from)
				io.Copy(from, to)
			}()
		}
	}()
}

func itoa(n int) string {
	s := ""
	for ; n > 0; n /= 10 {
		s = string(rune('0'+n%10)) + s
	}
	return s
}
