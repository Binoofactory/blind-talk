
### What that
- 음성기반 톡
- 향후 실시간 번역 포함 예정
- 특히 저시력 노인특화로 디바이스 글자를 표기하기는 하나 읽어주고 듣는 부분을 강화
- 귀가 잘 들리지 않는 노인의 경우 글자를 매우 크게 (가로로) 보여주도록 하는 것을 고려

### directory

```
chat-app/
 ├── frontend/              # Next.js (React + TS 기반 웹앱)
 │   ├── app/               # App Router (Next.js 13+)
 │   │   ├── layout.tsx
 │   │   ├── page.tsx       # 채팅 UI (텍스트/음성)
 │   │   └── globals.css
 │   ├── components/
 │   │   ├── ChatBox.tsx
 │   │   ├── Recorder.tsx
 │   │   └── MessageBubble.tsx
 │   ├── package.json
 │   ├── tsconfig.json
 │   └── next.config.js
 │
 ├── server/                # Node.js (Express + Google STT/TTS)
 │   ├── index.ts           # API 서버
 │   ├── routes/
 │   │   ├── stt.ts         # STT API
 │   │   └── tts.ts         # TTS API
 │   ├── package.json
 │   ├── tsconfig.json
 │   └── service-key.json   # Google Cloud 서비스 계정 키
 │
 └── README.md

```


### created by 
- botbinoo (wjsalsdnrk7@gmail.com)

