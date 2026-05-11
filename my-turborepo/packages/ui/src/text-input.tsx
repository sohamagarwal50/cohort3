type Props = {
    placeholder: string;
}
export function TextInput({placeholder}: Props) {
    return <input placeholder={placeholder} style = {
        {
            margin:10,
            padding:10,
            borderColor: 'black',
            borderWidth: 1
        }
    }></input>
}