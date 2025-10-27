<template>
  <div class="main">
    <a-form
      id="formLogin"
      class="user-layout-login"
      ref="formLogin"
      :form="form"
      @submit="handleSubmit"
    >
      <a-form-item>
        <a-input-group :compact="true">
          <a-select
            size="large"
            defaultValue="+86"
            showSearch
            :filterOption="filterOption"
            v-model="areaCode"
            style="width: 100px;"
          >
            <a-select-option
              v-for="(item,ids) in areaCodeList"
              :key="ids"
              :value="item.value +'_'+ids"
            >{{ item.value }}</a-select-option>
          </a-select>
          <a-input
            size="large"
            :placeholder="$t('phoneNum')"
            :style="{width: 'calc(100% - 100px)'}"
            v-decorator="['mobile', { initialValue: '15680978627', rules: [{required: true, message: ''}]}]"
          />
        </a-input-group>
      </a-form-item>
      <a-form-item>
        <a-input
          size="large"
          type="password"
          autocomplete="false"
          :placeholder="$t('password')"
          v-decorator="[
              'password',
              {rules: [{ required: true, message: '' }], validateTrigger: 'blur'}
            ]"
        >
          <a-icon slot="prefix" type="lock" :style="{ color: 'rgba(0,0,0,.25)' }" />
        </a-input>
      </a-form-item>
      <a-form-item style="margin-top:24px">
        <a-button
          size="large"
          type="primary"
          htmlType="submit"
          class="login-button"
          :loading="state.loginBtn"
          :disabled="state.loginBtn"
        >{{ $t('login') }}</a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { timeFix } from '@/utils/util'
import { getAreaCode } from '@/api/driver'

export default {
  data() {
    return {
      loginBtn: false,
      areaCode: '+86',
      areaCodeList: [],
      // login type: 0 email, 1 username, 2 telephone
      loginType: 0,
      isLoginError: false,
      requiredTwoStepCaptcha: false,
      stepCaptchaVisible: false,
      form: this.$form.createForm(this),
      state: {
        time: 60,
        loginBtn: false,
        // login type: 0 email, 1 username, 2 telephone
        loginType: 0,
        smsSendBtn: false
      }
    }
  },
  mounted() {
    this.$i18n.locale = localStorage.getItem('lang') || 'zh-cn'

    getAreaCode(this.$i18n.locale).then(res => {
      this.areaCodeList = res.data
    })
  },
  methods: {
    ...mapActions(['Login', 'Logout']),
    handleSubmit(e) {
      e.preventDefault()
      const {
        form: { validateFields },
        state,
        Login
      } = this

      state.loginBtn = true

      const validateFieldsKey = ['area_code', 'mobile', 'password']

      // const validateFieldsKey = ['username', 'password']

      validateFields(validateFieldsKey, { force: true }, (err, values) => {
        if (!err) {
          const loginParams = { ...values }
          // loginParams.username = this.mobile
          const arr = this.areaCode.split('_')
          loginParams.area_code = arr[0]

          loginParams.lang = this.$i18n.locale
          Login(loginParams, this.$i18n.locale)
            .then(res => this.loginSuccess(res))
            .catch(err => this.requestFailed(err))
            .finally(() => {
              state.loginBtn = false
            })
        } else {
          setTimeout(() => {
            state.loginBtn = false
          }, 600)
        }
      })
    },
    loginSuccess(res) {
      if (res.status === 1) {
        this.$router.push({ path: '/' })
        // 延迟 1 秒显示欢迎信息
        setTimeout(() => {
          this.$notification.success({
            message: this.$t('welcome'),
            description: `${timeFix()}，${this.$t('welcomeBack')}`
          })
        }, 1000)
        this.isLoginError = false
      } else {
        this.isLoginError = true
        this.requestFailed(res)
      }
    },
    requestFailed(err) {
      this.isLoginError = true
      this.$notification['error']({
        message: this.$t('error'),
        description: err.message || this.$t('requestError'),
        duration: 4
      })
    },
    filterOption(input, option) {
      return option.componentOptions.children[0].text.toLowerCase().indexOf(input.toLowerCase()) >= 0
    }
  }
}
</script>

<style lang="less" scoped>
.user-layout-login {
  label {
    font-size: 14px;
  }

  .getCaptcha {
    display: block;
    width: 100%;
    height: 40px;
  }

  .forge-password {
    font-size: 14px;
  }

  button.login-button {
    padding: 0 15px;
    font-size: 16px;
    height: 40px;
    width: 100%;
  }

  .user-login-other {
    text-align: left;
    margin-top: 24px;
    line-height: 22px;

    .item-icon {
      font-size: 24px;
      color: rgba(0, 0, 0, 0.2);
      margin-left: 16px;
      vertical-align: middle;
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: #1890ff;
      }
    }

    .register {
      float: right;
    }
  }
}
</style>
