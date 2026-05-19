import MyInput from './MyInput';

export default {
    title: 'Components/MyInput',
    component: MyInput,
    tags: ['autodocs'],
    argTypes: {
    label: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    },
};

export const Default = {
    args: {
    label: '名前',
    placeholder: '入力してください',
    },
};

export const Error = {
    args: {
    label: '名前',
    placeholder: '入力してください',
    error: '必須項目です',
    },
};

export const Disabled = {
    args: {
    label: '名前',
    disabled: true,
    },
};