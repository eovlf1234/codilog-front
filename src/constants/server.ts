import type { ServerStatus } from "../types/ServerStatus";

// 서버 상태
export const SERVER_STATUS = {
    CHECKING: "checking",
    ONLINE: "online",
    OFFLINE: "offline"
} as const satisfies Record<string, ServerStatus>;

// 서버 상태 메시지
export const SERVER_STATUS_MESSAGE: Record<ServerStatus, string> = {
    checking: "서버 연결 확인 중...",
    online: "서버 연결 정상",
    offline: "서버에 연결 할 수 없음"
};

// 기타 오류 메시지
export const SERVER_ERROR_MESSAGE = {
    TIMEOUT: "서버 응답 시간 초과",
    UNKNOWN: "알 수 없는 오류가 발생",
    HTTP: (status: number) => `서버 응답 오류 (${status})`
};