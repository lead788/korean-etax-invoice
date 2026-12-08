'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestEtaxSalesList: { path: "/rest/req_etax_sales_list", method: "POST" },
	getEtaxSalesList: { path: "/rest/get_etax_sales_list", method: "POST" },
	requestEtaxPurchaseList: { path: "/rest/req_etax_purchase_list", method: "POST" },
	getEtaxPurchaseList: { path: "/rest/get_etax_purchase_list", method: "POST" },
	requestEtaxSalesSummary: { path: "/rest/req_etax_sales_summary", method: "POST" },
	getEtaxSalesSummary: { path: "/rest/get_etax_sales_summary", method: "POST" },
	requestEtaxPurchaseSummary: { path: "/rest/req_etax_purchase_summary", method: "POST" },
	getEtaxPurchaseSummary: { path: "/rest/get_etax_purchase_summary", method: "POST" },
	requestEtaxIssue: { path: "/rest/req_etax_issue", method: "POST" },
	getEtaxIssue: { path: "/rest/get_etax_issue", method: "POST" },
	requestEtaxAmend: { path: "/rest/req_etax_amend", method: "POST" },
	getEtaxAmend: { path: "/rest/get_etax_amend", method: "POST" },
	requestEtaxStats: { path: "/rest/req_etax_stats", method: "POST" },
	getEtaxStats: { path: "/rest/get_etax_stats", method: "POST" },
	requestEtaxStatus: { path: "/rest/req_etax_status", method: "POST" },
	getEtaxStatus: { path: "/rest/get_etax_status", method: "POST" },
};

/** 전자세금계산서 매출내역 조회 요청 */
function requestEtaxSalesList(input, options) {
	return request(OPS.requestEtaxSalesList, input, options);
}

/** 전자세금계산서 매출내역 결과 조회 */
function getEtaxSalesList(input, options) {
	return request(OPS.getEtaxSalesList, input, options);
}

/** 전자세금계산서 매입내역 조회 요청 */
function requestEtaxPurchaseList(input, options) {
	return request(OPS.requestEtaxPurchaseList, input, options);
}

/** 전자세금계산서 매입내역 결과 조회 */
function getEtaxPurchaseList(input, options) {
	return request(OPS.getEtaxPurchaseList, input, options);
}

/** 전자세금계산서 매출 합계표 조회 요청 */
function requestEtaxSalesSummary(input, options) {
	return request(OPS.requestEtaxSalesSummary, input, options);
}

/** 전자세금계산서 매출 합계표 결과 조회 */
function getEtaxSalesSummary(input, options) {
	return request(OPS.getEtaxSalesSummary, input, options);
}

/** 전자세금계산서 매입 합계표 조회 요청 */
function requestEtaxPurchaseSummary(input, options) {
	return request(OPS.requestEtaxPurchaseSummary, input, options);
}

/** 전자세금계산서 매입 합계표 결과 조회 */
function getEtaxPurchaseSummary(input, options) {
	return request(OPS.getEtaxPurchaseSummary, input, options);
}

/** 전자세금계산서 조회 요청 */
function requestEtaxIssue(input, options) {
	return request(OPS.requestEtaxIssue, input, options);
}

/** 전자세금계산서 결과 조회 */
function getEtaxIssue(input, options) {
	return request(OPS.getEtaxIssue, input, options);
}

/** 수정세금계산서 조회 요청 */
function requestEtaxAmend(input, options) {
	return request(OPS.requestEtaxAmend, input, options);
}

/** 수정세금계산서 결과 조회 */
function getEtaxAmend(input, options) {
	return request(OPS.getEtaxAmend, input, options);
}

/** 전자세금계산서 매입·매출 통계 조회 요청 */
function requestEtaxStats(input, options) {
	return request(OPS.requestEtaxStats, input, options);
}

/** 전자세금계산서 매입·매출 통계 결과 조회 */
function getEtaxStats(input, options) {
	return request(OPS.getEtaxStats, input, options);
}

/** 전자세금계산서 전송 상태 조회 요청 */
function requestEtaxStatus(input, options) {
	return request(OPS.requestEtaxStatus, input, options);
}

/** 전자세금계산서 전송 상태 결과 조회 */
function getEtaxStatus(input, options) {
	return request(OPS.getEtaxStatus, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxSalesList(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxSalesList({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxPurchaseList(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxPurchaseList({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxSalesSummary(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxSalesSummary({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxPurchaseSummary(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxPurchaseSummary({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxIssue(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxIssue({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxAmend(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxAmend({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxStats(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxStats({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEtaxStatus(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEtaxStatus({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestEtaxSalesList: bind(requestEtaxSalesList),
		getEtaxSalesList: bind(getEtaxSalesList),
		requestEtaxPurchaseList: bind(requestEtaxPurchaseList),
		getEtaxPurchaseList: bind(getEtaxPurchaseList),
		requestEtaxSalesSummary: bind(requestEtaxSalesSummary),
		getEtaxSalesSummary: bind(getEtaxSalesSummary),
		requestEtaxPurchaseSummary: bind(requestEtaxPurchaseSummary),
		getEtaxPurchaseSummary: bind(getEtaxPurchaseSummary),
		requestEtaxIssue: bind(requestEtaxIssue),
		getEtaxIssue: bind(getEtaxIssue),
		requestEtaxAmend: bind(requestEtaxAmend),
		getEtaxAmend: bind(getEtaxAmend),
		requestEtaxStats: bind(requestEtaxStats),
		getEtaxStats: bind(getEtaxStats),
		requestEtaxStatus: bind(requestEtaxStatus),
		getEtaxStatus: bind(getEtaxStatus),
		waitForEtaxSalesList: function (id, options) { return waitForEtaxSalesList(id, Object.assign({}, base, options)); },
		waitForEtaxPurchaseList: function (id, options) { return waitForEtaxPurchaseList(id, Object.assign({}, base, options)); },
		waitForEtaxSalesSummary: function (id, options) { return waitForEtaxSalesSummary(id, Object.assign({}, base, options)); },
		waitForEtaxPurchaseSummary: function (id, options) { return waitForEtaxPurchaseSummary(id, Object.assign({}, base, options)); },
		waitForEtaxIssue: function (id, options) { return waitForEtaxIssue(id, Object.assign({}, base, options)); },
		waitForEtaxAmend: function (id, options) { return waitForEtaxAmend(id, Object.assign({}, base, options)); },
		waitForEtaxStats: function (id, options) { return waitForEtaxStats(id, Object.assign({}, base, options)); },
		waitForEtaxStatus: function (id, options) { return waitForEtaxStatus(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestEtaxSalesList;
module.exports.default = requestEtaxSalesList;
Object.assign(module.exports, { requestEtaxSalesList, getEtaxSalesList, requestEtaxPurchaseList, getEtaxPurchaseList, requestEtaxSalesSummary, getEtaxSalesSummary, requestEtaxPurchaseSummary, getEtaxPurchaseSummary, requestEtaxIssue, getEtaxIssue, requestEtaxAmend, getEtaxAmend, requestEtaxStats, getEtaxStats, requestEtaxStatus, getEtaxStatus, waitForEtaxSalesList, waitForEtaxPurchaseList, waitForEtaxSalesSummary, waitForEtaxPurchaseSummary, waitForEtaxIssue, waitForEtaxAmend, waitForEtaxStats, waitForEtaxStatus, createClient, ApickError });
