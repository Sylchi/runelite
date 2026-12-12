import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { IPHlpAPI } from './IPHlpAPI.js';
import { IcmpEchoReply } from './IcmpEchoReply.js';
import { LinuxTCPInfo } from './LinuxTCPInfo.js';
import { MacOSTCPConnectionInfo } from './MacOSTCPConnectionInfo.js';
import { RLLibC } from './RLLibC.js';
import { TCP_INFO_v0 } from './TCP_INFO_v0.js';
import { Timeval } from './Timeval.js';
import { Ws2_32 } from './Ws2_32.js';
import { Bytes } from '../../../../../../../tools/runtime/com/google/common/primitives/Bytes.js';
import { Memory } from '../../../../../../../tools/runtime/com/sun/jna/Memory.js';
import { Native } from '../../../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { Structure } from '../../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { IOException } from '../../../../../../../tools/runtime/java/io/IOException.js';
import { OSType } from '../../../util/OSType.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';
import { TCPInfo } from './TCPInfo.js';

export class Ping {
  static __f_RUNELITE_PING_done = false;
  static get RUNELITE_PING() {
    if (!Ping.__f_RUNELITE_PING_done) { Ping.__f_RUNELITE_PING_done = true; Ping.__f_RUNELITE_PING = __getBytes("RuneLitePing"); }
    return Ping.__f_RUNELITE_PING;
  }
  static set RUNELITE_PING(v) { Ping.__f_RUNELITE_PING = v; Ping.__f_RUNELITE_PING_done = true; }
  static __f_TIMEOUT_done = false;
  static get TIMEOUT() {
    if (!Ping.__f_TIMEOUT_done) { Ping.__f_TIMEOUT_done = true; Ping.__f_TIMEOUT = 2000; }
    return Ping.__f_TIMEOUT;
  }
  static set TIMEOUT(v) { Ping.__f_TIMEOUT = v; Ping.__f_TIMEOUT_done = true; }
  static __f_PORT_done = false;
  static get PORT() {
    if (!Ping.__f_PORT_done) { Ping.__f_PORT_done = true; Ping.__f_PORT = 43594; }
    return Ping.__f_PORT;
  }
  static set PORT(v) { Ping.__f_PORT = v; Ping.__f_PORT_done = true; }
  static __f_MAX_IPV4_HEADER_SIZE_done = false;
  static get MAX_IPV4_HEADER_SIZE() {
    if (!Ping.__f_MAX_IPV4_HEADER_SIZE_done) { Ping.__f_MAX_IPV4_HEADER_SIZE_done = true; Ping.__f_MAX_IPV4_HEADER_SIZE = 60; }
    return Ping.__f_MAX_IPV4_HEADER_SIZE;
  }
  static set MAX_IPV4_HEADER_SIZE(v) { Ping.__f_MAX_IPV4_HEADER_SIZE = v; Ping.__f_MAX_IPV4_HEADER_SIZE_done = true; }
  static __f_seq;
  static get seq() {
    Ping.__clinit();
    return Ping.__f_seq;
  }
  static set seq(v) { Ping.__clinit(); Ping.__f_seq = v; }

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (Ping.__clinitDone) return;
    Ping.__clinitDone = true;
  }

  static ping(...__args) {
    if (__args.length === 1) {
      return Ping.ping$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[1] === 'boolean') return Ping.ping$2(...__args);
    }
  }

  static ping$1(world) {
    Ping.__clinit();
    return Ping.ping(world, false);
  }

  static ping$2(world, useTcpPing) {
    Ping.__clinit();
    let inetAddress;
    try {
      (inetAddress = InetAddress.getByName(world.getAddress()));
    }
    catch (ex)
    {
      Ping.log.debug("error resolving host for world ping", ex);
      return (-1);
    }
    if ((!(inetAddress instanceof Inet4Address)))
    {
      Ping.log.debug("Only ipv4 ping is supported");
      return (-1);
    }
    try {
      switch (OSType.getOSType()) {
        case (typeof Windows === 'undefined' ? null : Windows):
        case (typeof MacOS === 'undefined' ? null : MacOS):
        case (typeof Linux === 'undefined' ? null : Linux):
        default:
      }
    }
    catch (ex)
    {
      Ping.log.warn("error pinging", ex);
      return (-1);
    }
  }

  static windowsPing(inetAddress) {
    Ping.__clinit();
    let ipHlpAPI = IPHlpAPI.INSTANCE;
    let ptr = ipHlpAPI.IcmpCreateFile();
    try {
      let address = inetAddress.getAddress();
      let data = new Memory(Ping.RUNELITE_PING.length);
      data.write(0, Ping.RUNELITE_PING, 0, Ping.RUNELITE_PING.length);
      let icmpEchoReply = new IcmpEchoReply(new Memory((IcmpEchoReply.SIZE + data.size())));
      (icmpEchoReply.size() == IcmpEchoReply.SIZE);
      let packed = ((((address[0] & 255) | ((address[1] & 255) << 8)) | ((address[2] & 255) << 16)) | ((address[3] & 255) << 24));
      let ret = ipHlpAPI.IcmpSendEcho(ptr, packed, data, (((data.size()) << 16) >> 16), Pointer.NULL, icmpEchoReply, (IcmpEchoReply.SIZE + ((data.size()) | 0)), Ping.TIMEOUT);
      if ((ret != 1))
      {
        return (-1);
      }
      return Math.toIntExact(icmpEchoReply.roundTripTime.longValue());
    }
    finally
    {
      ipHlpAPI.IcmpCloseHandle(ptr);
    }
  }

  static icmpPing(inetAddress, includeIpHeader) {
    Ping.__clinit();
    let libc = RLLibC.INSTANCE;
    let address = inetAddress.getAddress();
    let sock = libc.socket(libc.AF_INET, libc.SOCK_DGRAM, libc.IPPROTO_ICMP);
    if ((sock < 0))
    {
      throw new IOException("failed to open ICMP socket");
    }
    try {
      let tv = new Timeval();
      (tv.tv_sec = (Math.trunc(Ping.TIMEOUT / 1000)));
      tv.write();
      if ((libc.setsockopt(sock, libc.SOL_SOCKET, libc.SO_RCVTIMEO, tv.getPointer(), tv.size()) < 0))
      {
        throw new IOException("failed to set SO_RCVTIMEO");
      }
      if ((libc.setsockopt(sock, libc.SOL_SOCKET, libc.SO_SNDTIMEO, tv.getPointer(), tv.size()) < 0))
      {
        throw new IOException("failed to set SO_SNDTIMEO");
      }
      let seqno = (seq++);
      let request = [8, 0, 0, 0, 0, 0, (((((seqno >> 8) & 255)) << 24) >> 24), ((((seqno & 255)) << 24) >> 24)];
      (request = Bytes.concat(request, Ping.RUNELITE_PING));
      let checksum = checksum(request);
      (request[2] = (((((checksum >> 8) & 255)) << 24) >> 24));
      (request[3] = ((((checksum & 255)) << 24) >> 24));
      let addr = [(((libc.AF_INET) << 24) >> 24), 0, 0, 0, address[0], address[1], address[2], address[3], 0, 0, 0, 0, 0, 0, 0, 0];
      let size = ((8 + Ping.RUNELITE_PING.length) + (includeIpHeader ? Ping.MAX_IPV4_HEADER_SIZE : 0));
      let response = new Memory(size);
      let start = System.nanoTime();
      if ((libc.sendto(sock, request, request.length, 0, addr, addr.length) != request.length))
      {
        return (-1);
      }
      while (true)
      {
        if (((Math.trunc((System.nanoTime() - start) / 1000000)) > Ping.TIMEOUT))
        {
          Ping.log.debug("timeout elapsed checking for echo reply");
          break;
        }
        let rlen = libc.recvfrom(sock, response, size, 0, null, null);
        let end = System.nanoTime();
        if ((rlen <= 0))
        {
          Ping.log.debug("recvfrom() error: len {} errno {}", rlen, Native.getLastError());
          break;
        }
        let icmpHeaderOffset = 0;
        if (includeIpHeader)
        {
          let ihl = (response.getByte(0) & 15);
          (icmpHeaderOffset = (ihl << 2));
        }
        if (((icmpHeaderOffset + 7) >= rlen))
        {
          Ping.log.warn("packet too short (received {} bytes but icmp header offset is {})", rlen, icmpHeaderOffset);
          continue;
        }
        if ((response.getByte(icmpHeaderOffset) != 0))
        {
          Ping.log.debug("non-echo reply");
          continue;
        }
        let seq = ((((((response.getByte((icmpHeaderOffset + 6)) & 255) << 8) | (response.getByte((icmpHeaderOffset + 7)) & 255))) << 16) >> 16);
        if ((seqno != seq))
        {
          Ping.log.debug("sequence number mismatch ({} != {})", seqno, seq);
          continue;
        }
        return (((Math.trunc((end - start) / 1000000))) | 0);
      }
      return (-1);
    }
    finally
    {
      libc.close(sock);
    }
  }

  static checksum(data) {
    Ping.__clinit();
    let a = 0;
    for (let i = 0; (i < (data.length - 1)); (i += 2))
    {
      (a += (((data[i] & 255) << 8) | (data[(i + 1)] & 255)));
    }
    if (((data.length & 1) != 0))
    {
      (a += ((data[(data.length - 1)] & 255) << 8));
    }
    (a = (((a >> 16) & 65535) + (a & 65535)));
    return (((((~a) & 65535)) << 16) >> 16);
  }

  static tcpPing(inetAddress) {
    Ping.__clinit();
    {
      const socket = new Socket();
      try {
        socket.setSoTimeout(Ping.TIMEOUT);
        let start = System.nanoTime();
        socket.connect(new InetSocketAddress(inetAddress, Ping.PORT));
        let end = System.nanoTime();
        return (((Math.trunc((end - start) / 1000000))) | 0);
      }
      finally
      {
        socket.close();
      }
    }
  }

  static getTCPInfo(fd) {
    Ping.__clinit();
    switch (OSType.getOSType()) {
      case (typeof Windows === 'undefined' ? null : Windows):
      case (typeof MacOS === 'undefined' ? null : MacOS):
      case (typeof Linux === 'undefined' ? null : Linux):
      default:
    }
  }

  static getTCPInfoWindows(fd) {
    Ping.__clinit();
    let handle;
    try {
      let f = (FileDescriptor).class.getDeclaredField("fd");
      f.setAccessible(true);
      (handle = f.getInt(fd));
    }
    catch (__e)
    {
      Ping.log.debug(null, ex);
      return null;
    }
    let tcpInfoVersion = new IntByReference(0);
    let info = new TCP_INFO_v0();
    let bytesReturned = new IntByReference();
    let winsock = Ws2_32.INSTANCE;
    let rc;
    try {
      (rc = winsock.WSAIoctl(new WinNT.HANDLE(Pointer.createConstant(handle)), Ws2_32.SIO_TCP_INFO, tcpInfoVersion.getPointer(), Integer.BYTES, info.getPointer(), info.size(), bytesReturned, Pointer.NULL, Pointer.NULL));
    }
    catch (ex)
    {
      Ping.log.debug("WSAIoctl()", ex);
      return null;
    }
    if ((rc != 0))
    {
      Ping.log.debug("WSAIoctl(SIO_TCP_INFO) error");
      return null;
    }
    info.read();
    return info;
  }

  static getTCPInfoNix(fdObj) {
    Ping.__clinit();
    let fd;
    try {
      let f = (FileDescriptor).class.getDeclaredField("fd");
      f.setAccessible(true);
      (fd = f.getInt(fdObj));
    }
    catch (__e)
    {
      Ping.log.debug(null, ex);
      return null;
    }
    let out = ((OSType.getOSType() == OSType.MacOS) ? new MacOSTCPConnectionInfo() : new LinuxTCPInfo());
    let size = new IntByReference(out.size());
    let err = RLLibC.INSTANCE.getsockopt(fd, RLLibC.IPPROTO_TCP, RLLibC.TCP_INFO, out.getPointer(), size.getPointer());
    out.read();
    if ((err != 0))
    {
      Ping.log.debug("getsockopt(TCP_INFO): {}", Native.getLastError());
      return null;
    }
    return out;
  }

}

