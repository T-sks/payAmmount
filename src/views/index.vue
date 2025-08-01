<template>
    <div class="container">

        <div class="container-header">
            <img :src="KP" alt="">
            <div>
                <h4 style="font-size: 18px;font-weight: bold;">中港联名visa国际卡</h4>
                <p style="font-size: 13px;color: #999;margin-bottom: 5px;line-height: 15px">专为百姓扶贫人群定制卡，享百万补贴政策</p>
                <div class="nav-item">
                    <span>免年费</span>
                    <span>高额度</span>
                </div>
            </div>
        </div>


        <div class="container-content">
            <div class="item-content">
                <p><span class="item-icon">*</span><span>姓名</span></p>
                <input type="text" v-model="form.name" placeholder="请输入您的真实姓名">
            </div>
            <div class="item-content">
                <p><span class="item-icon">*</span><span>身份证号</span></p>
                <input type="text" v-model="form.idCard" placeholder="请输入您的身份证号码">
            </div>
            <div class="item-content">
                <p><span class="item-icon">*</span><span>手机号码</span></p>
                <input type="text" v-model="form.phone" placeholder="请输入您的手机号码">
            </div>
            <div class="item-content">
                <p><span class="item-icon">*</span><span>地址</span></p>
                <input type="text" v-model="form.address" placeholder="请输入地址">
            </div>
            <div class="item-content" style="align-items: flex-start;padding: 10px 0 20px 0">
                <div style="flex: 0 0 30px;">
                    <el-checkbox v-model="form.checkbox" size="large"></el-checkbox>
                </div>
                <div style="text-align: justify;font-size: 14px">我已阅读并同意
                    <span style="color: red;">《VISA银行国际卡章程》《线上申请国际卡业务须知与个人客户信息授权书》</span>
                </div>
            </div>

            <div class="btn-item">
                <button @click="onsubmit">提交申请</button>
            </div>
        </div>

        <div class="tip-item">
            <h4>申请须知</h4>
            <div>
                <p>
                    <el-icon><Warning /></el-icon>请确保填写的信息真实有效，银行将进行审核</p>
                <p>
                    <el-icon><Clock /></el-icon>审核通过后，卡片将在7-10个工作日内寄出</p>
            </div>
        </div>


        <el-drawer title="温馨提示" v-model="visible" size="500px" :direction="'btt'"
            style="border-radius: 15px 15px 0 0">
            <div style="text-align: center; display: flex;flex-direction: column;height: 100%;">
                <p>
                    <el-icon size="40" style="color: red;"><WarningFilled /></el-icon>
                </p>
                <p style="margin-bottom: 5px;font-size: 20px;">选择付款方式进行付款</p>
                <p style="margin-bottom: 20px;font-size: 14px;color: #999">点击付款按钮,确保顺利完成卡片制作邮寄！</p>
                <div class="zfItem">
                    <div v-for="(sa, index) in payType" :class="payType_count==index?'actView':''"
                        @click="payType_count = index ; handleType(sa)">
                        <el-image class="zfPic" :src="sa.pic" />
                        <span>{{ sa.label }}</span>
                    </div>
                </div>
                <el-button style="width: 100%;height: 50px;font-size: 18px;" size="large" type="danger" @click="handlePays" :loading="submitFlag">付款</el-button>
            </div>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import KP from "@/assets/kp.jpg"
import {onMounted, reactive, ref} from "vue";
import {ElMessage} from "element-plus";
import {ORDER_PARAMS, test} from "@/Api/config.ts";
import wx_pic from "@/assets/wx.png"
import zfb_pic from "@/assets/zfb.png"
import {Create_Order} from "@/Api/custom.ts";


const payType = ref([
    {label: '微信支付', value: 'wx', channel: '5555', pic: wx_pic},
    {label: '支付宝支付', value: 'zfb', channel: '555', pic: zfb_pic}
])
const payType_count = ref(0)
const form = reactive({
    name: "",
    idCard: "",
    phone: "",
    address:"",
    payType: '5555',
    checkbox: false
})
const visible = ref(false)
const submitFlag = ref(false)



const handleType = (sa: any) => {
    form.payType = sa.channel
}
const rules = (form: any) => {
    return !(form.name == '' || form.idCard == '' || form.phone == '' || form.address == '');
}
const onsubmit = () => {
    visible.value = true
    /*if (rules(form)) {
        if (form.checkbox) {
            visible.value = true
        } else {
            ElMessage.error('请同意阅读条款信息!')
        }
    } else {
        ElMessage.error('姓名、身份证、手机号、地址不能为空!')
    }*/
}
const handlePays = () => {
    submitFlag.value = true
    setTimeout(() => {
        const params = ORDER_PARAMS(form)
        Create_Order(params).then((res: any) => {
            console.log(res)
            if (res.status == 0) {
                ElMessage.success('订单创建成功')
            } else {
                ElMessage.error('订单创建失败')
                visible.value = false
            }
            submitFlag.value = false
        })
    }, 1200)
}
</script>

<style scoped lang="scss">
.container{
  background: #f8f8f8;
}
.container-header{
  display: flex;align-items: center;padding: 10px 10px 35px 10px;height: 100px;
  box-shadow: 0 22px 18px -18px rgba(121,121,221,.2);
  background: #fff;
  img{
    width: 110px;border-radius: 5px;position: relative;top: 15px;
  }
  > div {
    flex: 1;text-align: left;margin-left: 10px;

    .nav-item{
      display: flex;
      span{
        border: 1px red solid;font-size: 12px;color: red;
        margin: 4px;padding: 0 2px;border-radius: 3px;
      }
    }
  }
}
.container-content{
  padding: 10px;background: #fff;margin: 20px 5px 0 5px;border-radius: 10px;
  .item-content{
    display: flex;align-items: center;
    border-bottom: 1px #f0f0f0 solid; margin: 15px 0;
    > p{
      flex: 0 0 90px;font-size: 15px;
      .item-icon{
        color: red;padding-right: 2px;
      }
    }
    > input {
      flex: 1;height: 40px;padding: 0 10px;border: none;
      outline: none;font-size: 15px;
    }
    .checkbox{
      margin-right: 10px;position: relative;top: -8px;
      border: 1px #ddd solid;
    }
  }
}

.btn-item{
  display: flex;margin-top: 30px;
  button {
    width: 100%;font-size: 18px;height: 50px;background: green;color: #fff;
    border-radius: 50px;border: none;outline: none;
    transition: all 0.2s;
    &:active{
      opacity: 0.8;transform: scale(0.98);
    }
  }
}

.tip-item{
  margin: 20px 5px;padding: 10px 0;
  > h4 {
    font-size: 18px;padding-left: 10px;margin-bottom: 10px;position: relative;
    &::before{
      position: absolute;content: '';top: 12%;bottom: 12%;width: 4px;
      background: green;left: 0;border-radius: 8px;
    }
  }
  > div {
    background: #fff;padding: 10px 5px;border-radius: 10px;
    > p {
      font-size: 15px;color: #666; display: flex;align-items: center;padding-bottom: 10px;
        i {
            font-size: 18px;padding-right: 5px;color: orangered;
        }
    }
  }
}
.zfItem{
    display: flex;align-items: flex-start;flex: 1;padding-top: 20px;
    > div {
        display: flex;flex: 1;padding: 10px 15px;border: 1px #ddd solid;
        margin: 5px;border-radius: 4px;align-items: center;transition: all 0.2s;
        .zfPic{
            width: 27px;margin-right: 8px;
        }
        > span {
            font-size: 15px;
        }
    }

    .actView{
        border: 1px red solid; background: rgba(255,0,0,.02);
    }
}
</style>
