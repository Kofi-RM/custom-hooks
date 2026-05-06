import usePagination from "./usePagination";
import ItemMaker from "./ItemMaker";
import { useState } from "react";
import Button from "./Button";

export default function PaginationDemo() {
    const [itemPerPage, setItemPerPage] = useState(10)
    // const [currentPage, setCurrentPage] = useState(1)
    
    
    const paginationProps = {itemsPerPage:itemPerPage, initialPage: 1, totalItems:80}
    const paginationValues = usePagination(paginationProps)

    const setItemPerPageFunction = (e:React.ChangeEvent<HTMLSelectElement>) => {
        setItemPerPage(Number(e.target.value))
        console.log(e.target.value)
    }

    const prevPage = () => {
        if (paginationValues.canPrevPage) paginationValues.prevPage()
    }

    const nextPage = () => {
        if (paginationValues.canNextPage) paginationValues.nextPage()
    }
    return (
        <>
        <h1>Pagination Demo</h1>
        <div className = "flex justify-around ">
        <div>
        <p>Items per page</p>
        <select value = {itemPerPage}onChange= {setItemPerPageFunction}name="itemsPerPage" id="itemsPerPage">
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
            </select>
        </div>
        <p>Total Items:{paginationProps.totalItems}</p>
        </div>
        <ItemMaker startIndex = {paginationValues.startIndex} itemsOnCurrentPage = {paginationProps.itemsPerPage} />

        <Button name = "Previous Page" handler={prevPage}/>
        <Button name = "Next Page" handler = {nextPage} />
        </>
    )
}