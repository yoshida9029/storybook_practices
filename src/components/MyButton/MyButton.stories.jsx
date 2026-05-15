import MyButton from "./MyButton";

const meta = {
    title: "MyApp/MyButton",
    component: MyButton,
    tags: ["autodocs"],
    argTypes: {
    primary: {
        control: { type: "boolean" },
        description: "Primaryカラーを有効にするか",
    },
    backgroundColor: {
        control: { type: "color" },
        description: "背景色",
    },
    size: {
        control: { type: "inline-radio" },
        options: ["small", "medium", "large"],
        description: "ボタンの大きさ",
    },
    label: {
        control: { type: "text" },
        description: "ボタンのキャプション",
    },
    onClick: {
        action: "clicked",
        description: "clickハンドラー",
    },
    },
};

export default meta;

// デフォルト
export const Index = {
  args: {
    primary: true,
    size: "medium",
    label: "ボタン",
  },
};

// ホワイト
export const White = {
  args: {
    size: "small",
    label: "ホワイト",
    backgroundColor: "#ffffff",
  },
};

// サイズ比較（10系でも推奨される書き方）
export const Sizes = {
    render: (args) => (
    <div style={{ display: "flex", gap: "10px" }}>
        <MyButton {...args} size="small" label="Small" />
        <MyButton {...args} size="medium" label="Medium" />
        <MyButton {...args} size="large" label="Large" />
    </div>
    ),
};