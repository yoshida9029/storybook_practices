import{i as e}from"./preload-helper-Cs4UwXAW.js";import{t}from"./jsx-runtime-C2T8EUXA.js";var n,r,i,a,o,s,c=e((()=>{n=`_wrapper_uneh1_1`,r=`_label_uneh1_7`,i=`_input_uneh1_11`,a=`_error_uneh1_24`,o=`_errorMessage_uneh1_28`,s={wrapper:n,label:r,input:i,error:a,errorMessage:o}}));function l({label:e,error:t,disabled:n=!1,...r}){return(0,u.jsxs)(`div`,{className:s.wrapper,children:[e&&(0,u.jsx)(`label`,{className:s.label,children:e}),(0,u.jsx)(`input`,{className:`${s.input} ${t?s.error:``}`,disabled:n,...r}),t&&(0,u.jsx)(`p`,{className:s.errorMessage,children:t})]})}var u,d=e((()=>{c(),u=t(),l.__docgenInfo={description:``,methods:[],displayName:`MyInput`,props:{disabled:{defaultValue:{value:`false`,computed:!1},required:!1}}}})),f,p,m,h,g;e((()=>{d(),f={title:`Components/MyInput`,component:l,tags:[`autodocs`],argTypes:{label:{control:`text`},error:{control:`text`},placeholder:{control:`text`},disabled:{control:`boolean`}}},p={args:{label:`名前`,placeholder:`入力してください`}},m={args:{label:`名前`,placeholder:`入力してください`,error:`必須項目です`}},h={args:{label:`名前`,disabled:!0}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: '名前',
    placeholder: '入力してください'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: '名前',
    placeholder: '入力してください',
    error: '必須項目です'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: '名前',
    disabled: true
  }
}`,...h.parameters?.docs?.source}}},g=[`Default`,`Error`,`Disabled`]}))();export{p as Default,h as Disabled,m as Error,g as __namedExportsOrder,f as default};