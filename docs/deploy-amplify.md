# AWS Amplify 배포

Vercel(`vercel.json`)과 병행하는 사내 AWS 배포 경로. Next.js 16 App Router + Supabase SSR이므로
정적 export가 아닌 **Amplify Hosting의 Next.js SSR(WEB_COMPUTE)** 모드로 배포한다.

빌드 스펙은 레포 루트 `amplify.yml`에 있다 (pnpm corepack 활성화 → `pnpm build`).

## 최초 세팅 (콘솔)

1. **Amplify → New app → Host web app** 에서 이 레포 연결.
2. Amplify가 `amplify.yml`을 자동 인식한다. 빌드 설정을 별도 입력할 필요 없음.
3. 빌드 후 플랫폼이 `WEB_COMPUTE`(SSR)로 잡히는지 확인. 정적(`WEB`)으로 잡히면 SSR 라우트가 동작하지 않는다.

> Next 16 호환: Amplify의 매니지드 Next.js 어댑터는 버전 랙이 있을 수 있다.
> 첫 빌드에서 SSR 감지/실행이 실패하면 Amplify 빌드 이미지 버전을 최신으로 올려 재시도.

## 환경변수 (App settings → Environment variables)

모두 `NEXT_PUBLIC_*` 이라 **빌드 타임에 인라인**된다. 빌드 전 반드시 등록할 것.

| Key | 설명 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 배포 도메인 (metadataBase·OG·robots 절대경로 기준) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Project Settings → API |

## IAM

사내 AWS 계정에서 Amplify 앱을 만들/배포하는 주체에게 필요한 권한:

- 배포 운영자(콘솔/CI): `aws-amplify` 관련 권한 (`amplify:*`을 최소 범위로 좁혀 사용 권장).
- Amplify 서비스 역할(Service role): 앱 생성 시 Amplify가 빌드·SSR 컴퓨트 프로비저닝에 사용.
  기본 관리형 정책 `AmplifyBackendDeployFullAccess` 또는 사내 보안 기준에 맞춘 커스텀 정책을 연결.

Supabase는 외부 SaaS이므로 별도 IAM 불필요 (위 env로만 연결).
