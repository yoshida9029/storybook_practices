import{i as e}from"./preload-helper-Cs4UwXAW.js";import{t}from"./jsx-runtime-C2T8EUXA.js";import{t as n}from"./button-COW0H0jD.js";function r({primary:e=!1,backgroundColor:t=null,size:n=`medium`,label:r=`Button`,...a}){let o=e?`storybook-button--primary`:`storybook-button--secondary`;return(0,i.jsx)(`button`,{type:`button`,className:[`storybook-button`,`storybook-button--${n}`,o].join(` `),style:t&&{backgroundColor:t},...a,children:r})}var i,a=e((()=>{n(),i=t(),r.__docgenInfo={description:``,methods:[],displayName:`MyButton`,props:{primary:{defaultValue:{value:`false`,computed:!1},required:!1},backgroundColor:{defaultValue:{value:`null`,computed:!1},required:!1},size:{defaultValue:{value:`'medium'`,computed:!1},required:!1},label:{defaultValue:{value:`'Button'`,computed:!1},required:!1}}}})),o,s,c,l,u,d;e((()=>{a(),o=t(),s={title:`MyApp/MyButton`,component:r,tags:[`autodocs`],argTypes:{primary:{control:{type:`boolean`},description:`Primaryカラーを有効にするか`},backgroundColor:{control:{type:`color`},description:`背景色`},size:{control:{type:`inline-radio`},options:[`small`,`medium`,`large`],description:`ボタンの大きさ`},label:{control:{type:`text`},description:`ボタンのキャプション`},onClick:{action:`clicked`,description:`clickハンドラー`}}},c={args:{primary:!0,size:`medium`,label:`ボタン`}},l={args:{size:`small`,label:`ホワイト`,backgroundColor:`#ffffff`}},u={render:e=>(0,o.jsxs)(`div`,{style:{display:`flex`,gap:`10px`},children:[(0,o.jsx)(r,{...e,size:`small`,label:`Small`}),(0,o.jsx)(r,{...e,size:`medium`,label:`Medium`}),(0,o.jsx)(r,{...e,size:`large`,label:`Large`})]})},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    primary: true,
    size: "medium",
    label: "ボタン"
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small",
    label: "ホワイト",
    backgroundColor: "#ffffff"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    gap: "10px"
  }}>
        <MyButton {...args} size="small" label="Small" />
        <MyButton {...args} size="medium" label="Medium" />
        <MyButton {...args} size="large" label="Large" />
    </div>
}`,...u.parameters?.docs?.source}}},d=[`Index`,`White`,`Sizes`]}))();export{c as Index,u as Sizes,l as White,d as __namedExportsOrder,s as default};