import md5 from "blueimp-md5";

/**
 * 商户信息
 */
export const MID = 'M200308'
export const KEY = 'b9cb9ff5ec46b20635dae705be5c0ac6'
export const NOTIFY_URL = '34.92.13.192'
export const MONEY = '22.00'


/**
 * mid                  【必填】商户号-可在个人信息页查看
 * merOrderTid          【必填】商户单号 长度最多30位 不允许包含除 (-横杠) (_下划线) 以外的特殊字符
 * money                【必填】金额(元)-最多允许2位小数
 * channelCode          【必填】通道编码-联系客服索要
 * clientUserPayRemark  【非必填】付款人备注 (某些特定通道需要填写,具体可咨询客服) 如传了此参数需参与签名
 * clientUserId         【非必填】商户端用户id (某些特定通道需要填写,具体可咨询客服), 如传了此参数需参与签名
 * clientUserName       【非必填】商户端用户昵称 (某些特定通道需要填写,具体可咨询客服) 如传了此参数需参与签名
 * clientIp             【非必填】商户端会员IP请提供会员真实IP
 * notifyUrl            【必填】回调地址-订单成功或失败都会回调-不允许携带参数
 * returnUrl            【非必填】返回地址-订单成功后要跳转的地址。如传了此参数需参与签名
 * sign                 签名-具体查看api支付接口对接说明
 */
export const ORDER_PARAMS = (form: any) => {
    const Tid = createOrderId()
    const signCode = createSign(Tid, form.payType)
    // return `mid=${MID}&money=${MONEY}&merOrderTid=${Tid}&channelCode=${form.payType}&notifyUrl=${NOTIFY_URL}&sign=${sign}`;
    return {
        mid: MID,
        money: MONEY,
        merOrderTid: Tid,
        channelCode: form.payType,
        notifyUrl: NOTIFY_URL,
        sign: signCode
    }
}


/**
 * 订单号生成， 商户单号 长度最多30位 不允许包含除 (-横杠) (_下划线) 以外的特殊字符
 */
export function createOrderId() {
    const str = '0123456789'
    // 取随机4位数
    let code = ''
    for (let i = 0; i < 4; i++) {
        code += str[Math.floor(Math.random() * str.length)]
    }
    return  new Date().getTime() + code
}

/**
 * sign签名信息生成，使用MD5
 * 参数排序：sign=md5(channelCode=3333&merOrderTid=2310140101445119&mid=M200002&money=100.00&notifyUrl=https://localhost:44311&ca06ddfb84a8676887510849c2b1e829)
 */
export function createSign(Tid: any, code: any) {
    const str = `channelCode=${code}&merOrderTid=${Tid}&mid=${MID}&money=${MONEY}&notifyUrl=${NOTIFY_URL}&${KEY}`
    return md5(str);
}
