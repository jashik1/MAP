export * as legacy from "@package/org/apache/maven/repository/legacy";

declare module "@package/org/apache/maven/repository" {
    export class $Proxy {
        getProtocol(): string;
        getHost(): string;
        getPort(): number;
        getPassword(): string;
        getUserName(): string;
        setProtocol(arg0: string): void;
        setPassword(arg0: string): void;
        setHost(arg0: string): void;
        setPort(arg0: number): void;
        getNonProxyHosts(): string;
        getNtlmHost(): string;
        setNtlmHost(arg0: string): void;
        setNtlmDomain(arg0: string): void;
        setUserName(arg0: string): void;
        getNtlmDomain(): string;
        setNonProxyHosts(arg0: string): void;
        static PROXY_HTTP: string;
        static PROXY_SOCKS4: string;
        static PROXY_SOCKS5: string;
        constructor();
    }
}
