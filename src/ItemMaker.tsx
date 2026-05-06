

type ItemProps = {itemsOnCurrentPage:number, startIndex:number

}
export default function ItemMaker({startIndex, itemsOnCurrentPage}:ItemProps) {

    let items: number[] = [];
console.log(startIndex)
    for(let x = startIndex + 1; x < itemsOnCurrentPage + startIndex + 1; x++) {
        items.push(x)
    }
    console.log(items)
    console.log(itemsOnCurrentPage)
    return (
        <div>
        {items.map((index) => <p>Item {index}</p>)}
        {/* {Array.from({length: itemsOnCurrentPage}, (_, i) => (
            <p key = {i}>Item {i + 1}</p>
        ))} */}
        </div>

    )



}