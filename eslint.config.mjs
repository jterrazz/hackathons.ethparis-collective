import stylistic from '@stylistic/eslint-plugin'
import vue from 'eslint-plugin-vue'

export default [
  ...vue.configs['flat/base'],
  {
    files: ['**/*.{js,vue}'],
    plugins: { '@stylistic': stylistic },
    rules: {
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      '@stylistic/indent': ['error', 2]
    }
  }
]
