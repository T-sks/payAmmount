import request from "@/axios/request.ts";


/**
 * 下单地址
 */
export const ORDER_URL = '/api/services/app/Api_PayOrder/CreateOrderPay'


/**
 * 订单查询地址
 */
export const ORDER_QUERY_URL = '/api/services/app/Api_PayOrder/QueryPayOrder'


/**
 * 下单接口信息
 */
export function Create_Order(data: any) {
    return request({
        url: ORDER_QUERY_URL,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        method: "POST",
        data: data
    })
}
