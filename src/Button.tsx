type ButtonProp = {
    handler(): void
    name: string
}


export default function Button({handler, name}:ButtonProp) {

    return (
        <>
        <button className = "hover:cursor-pointer w-40 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition" onClick = {handler}>{name}</button>
        </>
    )
}