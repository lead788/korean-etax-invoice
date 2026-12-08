# korean-etax-invoice — 전자세금계산서 매입·매출 조회 (Korean electronic tax invoice records)

[![npm](https://img.shields.io/npm/v/korean-etax-invoice.svg)](https://www.npmjs.com/package/korean-etax-invoice) [![license](https://img.shields.io/npm/l/korean-etax-invoice.svg)](LICENSE)

**전자세금계산서 매입·매출 내역과 합계표, 거래처·품목, 전송 상태를 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean electronic tax invoice sales, purchase, summary and status records.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice) · [개발가이드](https://apick.app/dev_guide/data_etax_sales_list?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-etax-invoice
```

```js
const { requestEtaxSalesList } = require('korean-etax-invoice');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestEtaxSalesList({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestEtaxSalesList({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**전자세금계산서 매출내역 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_etax_sales_list/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","businessNo":"sample-businessNo","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_etax_sales_list \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","businessNo":"sample-businessNo","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [전자세금계산서 매출내역 조회 요청 개발가이드](https://apick.app/dev_guide/data_etax_sales_list?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-etax-invoice` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-etax-invoice').requestEtaxSalesList({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','businessNo':'sample-businessNo','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestEtaxSalesList } = require('korean-etax-invoice');

const result = await requestEtaxSalesList({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestEtaxSalesList()` | 전자세금계산서 매출내역 조회 요청 | 20P |
| `getEtaxSalesList()` | 전자세금계산서 매출내역 결과 조회 | 개발가이드 참고 |
| `requestEtaxPurchaseList()` | 전자세금계산서 매입내역 조회 요청 | 20P |
| `getEtaxPurchaseList()` | 전자세금계산서 매입내역 결과 조회 | 개발가이드 참고 |
| `requestEtaxSalesSummary()` | 전자세금계산서 매출 합계표 조회 요청 | 20P |
| `getEtaxSalesSummary()` | 전자세금계산서 매출 합계표 결과 조회 | 개발가이드 참고 |
| `requestEtaxPurchaseSummary()` | 전자세금계산서 매입 합계표 조회 요청 | 20P |
| `getEtaxPurchaseSummary()` | 전자세금계산서 매입 합계표 결과 조회 | 개발가이드 참고 |
| `requestEtaxIssue()` | 전자세금계산서 조회 요청 | 20P |
| `getEtaxIssue()` | 전자세금계산서 결과 조회 | 개발가이드 참고 |
| `requestEtaxAmend()` | 수정세금계산서 조회 요청 | 20P |
| `getEtaxAmend()` | 수정세금계산서 결과 조회 | 개발가이드 참고 |
| `requestEtaxStats()` | 전자세금계산서 매입·매출 통계 조회 요청 | 20P |
| `getEtaxStats()` | 전자세금계산서 매입·매출 통계 결과 조회 | 개발가이드 참고 |
| `requestEtaxStatus()` | 전자세금계산서 전송 상태 조회 요청 | 20P |
| `getEtaxStatus()` | 전자세금계산서 전송 상태 결과 조회 | 개발가이드 참고 |
| `waitForEtaxSalesList(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxPurchaseList(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxSalesSummary(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxPurchaseSummary(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxIssue(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxAmend(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxStats(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEtaxStatus(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestEtaxSalesList(input, options?)` — 전자세금계산서 매출내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `from` | string | 선택 | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | string | 선택 | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

### `getEtaxSalesList(input, options?)` — 전자세금계산서 매출내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxPurchaseList(input, options?)` — 전자세금계산서 매입내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `from` | string | 선택 | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | string | 선택 | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

### `getEtaxPurchaseList(input, options?)` — 전자세금계산서 매입내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxSalesSummary(input, options?)` — 전자세금계산서 매출 합계표 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `from` | string | 선택 | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | string | 선택 | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

### `getEtaxSalesSummary(input, options?)` — 전자세금계산서 매출 합계표 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxPurchaseSummary(input, options?)` — 전자세금계산서 매입 합계표 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `from` | string | 선택 | 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 |
| `to` | string | 선택 | 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |

### `getEtaxPurchaseSummary(input, options?)` — 전자세금계산서 매입 합계표 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxIssue(input, options?)` — 전자세금계산서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 발행자 사업자등록번호 10자리 |
| `idempotency_key` | string | 필수 | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `buyerNo` | string | 필수 | 공급받는자 사업자등록번호 10자리 |
| `buyerName` | string | 필수 | 공급받는자 상호 |
| `writtenDate` | string | 선택 | 작성일자 8자리(YYYYMMDD). 없으면 오늘 |
| `items` | string | 필수 | 품목 목록(itemName·quantity·unitPrice· upplyAmount·taxAmount) |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getEtaxIssue(input, options?)` — 전자세금계산서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxAmend(input, options?)` — 수정세금계산서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 발행자 사업자등록번호 10자리 |
| `idempotency_key` | string | 필수 | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `originApprovalNo` | string | 필수 | 수정 대상 원본 승인번호 |
| `amendCode` | string | 필수 | 수정사유 코드 1~6 |
| `amendReason` | string | 선택 | 수정사유 설명 |
| `buyerNo` | string | 필수 | 공급받는자 사업자등록번호 10자리 |
| `buyerName` | string | 필수 | 공급받는자 상호 |
| `writtenDate` | string | 선택 | 작성일자 8자리(YYYYMMDD). 없으면 오늘 |
| `items` | string | 필수 | 품목 목록(itemName·quantity·unitPrice· upplyAmount·taxAmount) |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getEtaxAmend(input, options?)` — 수정세금계산서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxStats(input, options?)` — 전자세금계산서 매입·매출 통계 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `from` | string | 선택 | 조회 시작 연월 6자리(YYYYMM). 없으면 올해 1월 |
| `to` | string | 선택 | 조회 종료 연월 6자리(YYYYMM). 없으면 이번 달 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. |

### `getEtaxStats(input, options?)` — 전자세금계산서 매입·매출 통계 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEtaxStatus(input, options?)` — 전자세금계산서 전송 상태 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `businessNo` | string | 필수 | 사업자등록번호 10자리 |
| `approval_nos` | string | 필수 | 확인할 승인번호 목록(최대 100건) |
| `agreed` | boolean | 선택 | 바인딩이 없을 때 사업자 정보 확인에 동의하면 true |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getEtaxStatus(input, options?)` — 전자세금계산서 전송 상태 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForEtaxSalesList`

```js
const { requestEtaxSalesList, waitForEtaxSalesList } = require('korean-etax-invoice');
const accepted = await requestEtaxSalesList({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxSalesList(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxPurchaseList`

```js
const { requestEtaxPurchaseList, waitForEtaxPurchaseList } = require('korean-etax-invoice');
const accepted = await requestEtaxPurchaseList({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxPurchaseList(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxSalesSummary`

```js
const { requestEtaxSalesSummary, waitForEtaxSalesSummary } = require('korean-etax-invoice');
const accepted = await requestEtaxSalesSummary({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxSalesSummary(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxPurchaseSummary`

```js
const { requestEtaxPurchaseSummary, waitForEtaxPurchaseSummary } = require('korean-etax-invoice');
const accepted = await requestEtaxPurchaseSummary({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxPurchaseSummary(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxIssue`

```js
const { requestEtaxIssue, waitForEtaxIssue } = require('korean-etax-invoice');
const accepted = await requestEtaxIssue({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', idempotency_key: 'sample-idempotency_key', buyerNo: 'sample-buyerNo', buyerName: 'sample-buyerName', items: 'sample-items', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxIssue(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxAmend`

```js
const { requestEtaxAmend, waitForEtaxAmend } = require('korean-etax-invoice');
const accepted = await requestEtaxAmend({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', idempotency_key: 'sample-idempotency_key', originApprovalNo: 'sample-originApprovalNo', amendCode: 'sample-amendCode', buyerNo: 'sample-buyerNo', buyerName: 'sample-buyerName', items: 'sample-items', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxAmend(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxStats`

```js
const { requestEtaxStats, waitForEtaxStats } = require('korean-etax-invoice');
const accepted = await requestEtaxStats({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxStats(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEtaxStatus`

```js
const { requestEtaxStatus, waitForEtaxStatus } = require('korean-etax-invoice');
const accepted = await requestEtaxStatus({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', businessNo: 'sample-businessNo', approval_nos: 'sample-approval_nos', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEtaxStatus(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-cash-receipt | [npm](https://www.npmjs.com/package/korean-cash-receipt) | [GitHub](https://github.com/lead788/korean-cash-receipt) |
| korean-business-sales-purchase | [npm](https://www.npmjs.com/package/korean-business-sales-purchase) | [GitHub](https://github.com/lead788/korean-business-sales-purchase) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_etax_sales_list?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-etax-invoice)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
