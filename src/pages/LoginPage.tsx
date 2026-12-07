import "./LoginPage.css";
import { useNavigate } from "react-router-dom";
import type React from "react";
import { useCallback, useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";
import axios from "axios";
import type { ServerStatus } from "../types/ServerStatus";
import { SERVER_STATUS,
  SERVER_STATUS_MESSAGE,
  SERVER_ERROR_MESSAGE } from "../constants/server";

const BACKEND_URL = "https://codilog-back.onrender.com";

const TEST_ACCOUNT = {
  loginId: "01000000000",
  password: "0000"
};

const LoginPage = () => {

  // 서버 확인
  const [serverStatus, setServerStatus] = useState<ServerStatus>(SERVER_STATUS.CHECKING);
  const [serverMessage, setServerMessage] = useState(SERVER_STATUS_MESSAGE[SERVER_STATUS.CHECKING]);

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // 서버 확인
  const checkServer = useCallback(async () => {

    setServerStatus(SERVER_STATUS.CHECKING);
    setServerMessage(SERVER_STATUS_MESSAGE[SERVER_STATUS.CHECKING]);

    const controller = new AbortController();

    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, 120000);

    // 최대 2분 대기
    try {
      const response = await fetch(`${BACKEND_URL}/users/health`, {
        method: "GET",
        mode: "cors",
        cache: "no-store",
        credentials: "omit",
        signal: controller.signal
      });

      if(!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setServerStatus(SERVER_STATUS.ONLINE);
      setServerMessage(SERVER_STATUS_MESSAGE[SERVER_STATUS.ONLINE]);

    } catch(error: unknown) {

      setServerStatus(SERVER_STATUS.OFFLINE);

      // 응답 시간 초과
      if(error instanceof DOMException && error.name === "AbortError") {
          setServerMessage(SERVER_ERROR_MESSAGE.TIMEOUT);
      }
      // 서버에서 오류 응답
      else if(error instanceof Error && error.message.startsWith("HTTP ")) {
        setServerMessage(SERVER_ERROR_MESSAGE.HTTP(Number(error.message.substring(5))));
      }
      // 서버 연결 실패
      else {
        setServerMessage(SERVER_STATUS_MESSAGE[SERVER_STATUS.OFFLINE]);
      }
    } finally {
      window.clearInterval(timeoutId);
    }
  }, []);

  // 서버 상태 확인
  useEffect(() => {
    void checkServer();
  }, [checkServer]);

  // 로그인 누를 시
  const login = async(id: string, pw: string) => {
    
    try {
      await api.post("/users/login", {
        loginId: id,
        password: pw
      },
      {
        withCredentials: true
      });

      navigate("/home");

    } catch(error: unknown) {
      if(axios.isAxiosError(error)) {
        toast.error(error.response?.data.message);
      } else {
        toast.error("알 수 없는 오류가 발생하였습니다.");
      }
    }
  }

  const nomalLogin = async(e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    await login(loginId, password);
  };

  const testLogin = async () => {
    await login(TEST_ACCOUNT.loginId, TEST_ACCOUNT.password);
  };

  // 전화번호
  const phoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^0-9]/g, "");

    value = value.slice(0, 11);

    setLoginId(value);
  };


  return (
    <div className="login">
      <div className="login-container">
        <h3 className="login-logo">코디로그</h3>
        <div className={`server-status ${serverStatus}`} role="status" aria-live="polite">
          <span className="server-status-dot" />
          <span>{serverMessage}</span>
          {serverStatus === SERVER_STATUS.OFFLINE && (
            <button type="button" className="server-status-retry" onClick={() => void checkServer()}>다시확인</button>
          )}
        </div>
        <form onSubmit={nomalLogin} method="post" className="login-form">
          <div>
            <input className="login-input" type="tel" inputMode="numeric" maxLength={13} name="loginId" placeholder="전화번호(01012345678)" value={loginId} onChange={phoneChange} />
            <input className="login-input" type="password" name="password" placeholder="비밀번호" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit">로그인</button>
        </form>
        <button className="test-submit" onClick={testLogin}>테스트 계정 로그인</button>
        <div className="login-signup">
          <button onClick={() => navigate("/signup")}>회원가입</button>
        </div>
        <div className="login-notices">
          <div className="login-notice">
            <strong>※ 서버 이용 안내</strong>
            <p>- 최초 접속 시 서버가 시작되는는 데 3분정도 소요될 수 있습니다.</p>
            <p>- 무료 서버 환경으로 인해 API 요청 및 데이터 조회 시 응답이 지연될 수 있습니다.</p>
          </div>
          <div className="login-notice">
            <strong>※ AI 코디 추천 안내(임시오류)</strong>
            <p>- 현재 Gemini API의 지역 지원 확인 문제로 AI 코디 추천 기능이 일시적으로 제공되지 않습니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;