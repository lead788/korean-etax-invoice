export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestEtaxSalesListInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 */
	from?: string;
	/** 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 */
	to?: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
}
/** 전자세금계산서 매출내역 조회 요청 */
export function requestEtaxSalesList(input: RequestEtaxSalesListInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxSalesListInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 매출내역 결과 조회 */
export function getEtaxSalesList(input: GetEtaxSalesListInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxPurchaseListInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 */
	from?: string;
	/** 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 */
	to?: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
}
/** 전자세금계산서 매입내역 조회 요청 */
export function requestEtaxPurchaseList(input: RequestEtaxPurchaseListInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxPurchaseListInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 매입내역 결과 조회 */
export function getEtaxPurchaseList(input: GetEtaxPurchaseListInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxSalesSummaryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 */
	from?: string;
	/** 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 */
	to?: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
}
/** 전자세금계산서 매출 합계표 조회 요청 */
export function requestEtaxSalesSummary(input: RequestEtaxSalesSummaryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxSalesSummaryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 매출 합계표 결과 조회 */
export function getEtaxSalesSummary(input: GetEtaxSalesSummaryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxPurchaseSummaryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 조회 시작일 8자리(YYYYMMDD). 없으면 최근 90일 */
	from?: string;
	/** 조회 종료일 8자리(YYYYMMDD). 없으면 오늘 */
	to?: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
}
/** 전자세금계산서 매입 합계표 조회 요청 */
export function requestEtaxPurchaseSummary(input: RequestEtaxPurchaseSummaryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxPurchaseSummaryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 매입 합계표 결과 조회 */
export function getEtaxPurchaseSummary(input: GetEtaxPurchaseSummaryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxIssueInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발행자 사업자등록번호 10자리 */
	businessNo: string;
	/** 같은 발급을 두 번 처리하지 않게 하는 요청 키 */
	idempotency_key: string;
	/** 공급받는자 사업자등록번호 10자리 */
	buyerNo: string;
	/** 공급받는자 상호 */
	buyerName: string;
	/** 작성일자 8자리(YYYYMMDD). 없으면 오늘 */
	writtenDate?: string;
	/** 품목 목록(itemName·quantity·unitPrice· supplyAmount·taxAmount) */
	items: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 전자세금계산서 조회 요청 */
export function requestEtaxIssue(input: RequestEtaxIssueInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxIssueInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 결과 조회 */
export function getEtaxIssue(input: GetEtaxIssueInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxAmendInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발행자 사업자등록번호 10자리 */
	businessNo: string;
	/** 같은 발급을 두 번 처리하지 않게 하는 요청 키 */
	idempotency_key: string;
	/** 수정 대상 원본 승인번호 */
	originApprovalNo: string;
	/** 수정사유 코드 1~6 */
	amendCode: string;
	/** 수정사유 설명 */
	amendReason?: string;
	/** 공급받는자 사업자등록번호 10자리 */
	buyerNo: string;
	/** 공급받는자 상호 */
	buyerName: string;
	/** 작성일자 8자리(YYYYMMDD). 없으면 오늘 */
	writtenDate?: string;
	/** 품목 목록(itemName·quantity·unitPrice· supplyAmount·taxAmount) */
	items: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 수정세금계산서 조회 요청 */
export function requestEtaxAmend(input: RequestEtaxAmendInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxAmendInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 수정세금계산서 결과 조회 */
export function getEtaxAmend(input: GetEtaxAmendInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxStatsInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 조회 시작 연월 6자리(YYYYMM). 없으면 올해 1월 */
	from?: string;
	/** 조회 종료 연월 6자리(YYYYMM). 없으면 이번 달 */
	to?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
	/** 대표자 본인 확인 동의. bind_id 가 없으면 true 로 보내야 접수됩니다. 빠지면 인증을 보내지 않고 무과금으로 거절합니다. 결과에 대표자명이 있으면 응답의 bind_id 로 다음 조회에 다시 쓸 수 있습니다. */
	agreed?: boolean;
}
/** 전자세금계산서 매입·매출 통계 조회 요청 */
export function requestEtaxStats(input: RequestEtaxStatsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxStatsInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 매입·매출 통계 결과 조회 */
export function getEtaxStats(input: GetEtaxStatsInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEtaxStatusInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자등록번호 10자리 */
	businessNo: string;
	/** 확인할 승인번호 목록(최대 100건) */
	approval_nos: string;
	/** 바인딩이 없을 때 사업자 정보 확인에 동의하면 true */
	agreed?: boolean;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 전자세금계산서 전송 상태 조회 요청 */
export function requestEtaxStatus(input: RequestEtaxStatusInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEtaxStatusInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 전자세금계산서 전송 상태 결과 조회 */
export function getEtaxStatus(input: GetEtaxStatusInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForEtaxSalesList(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxPurchaseList(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxSalesSummary(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxPurchaseSummary(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxIssue(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxAmend(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxStats(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEtaxStatus(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestEtaxSalesList(input: RequestEtaxSalesListInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxSalesList(input: GetEtaxSalesListInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxPurchaseList(input: RequestEtaxPurchaseListInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxPurchaseList(input: GetEtaxPurchaseListInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxSalesSummary(input: RequestEtaxSalesSummaryInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxSalesSummary(input: GetEtaxSalesSummaryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxPurchaseSummary(input: RequestEtaxPurchaseSummaryInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxPurchaseSummary(input: GetEtaxPurchaseSummaryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxIssue(input: RequestEtaxIssueInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxIssue(input: GetEtaxIssueInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxAmend(input: RequestEtaxAmendInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxAmend(input: GetEtaxAmendInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxStats(input: RequestEtaxStatsInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxStats(input: GetEtaxStatsInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEtaxStatus(input: RequestEtaxStatusInput, options?: ApickOptions): Promise<ApickResponse>;
	getEtaxStatus(input: GetEtaxStatusInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForEtaxSalesList(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxPurchaseList(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxSalesSummary(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxPurchaseSummary(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxIssue(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxAmend(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxStats(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEtaxStatus(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestEtaxSalesList;
export default main;
