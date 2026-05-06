import usePagination from "./usePagination";
import ItemMaker from "./ItemMaker";
import { useEffect, useState, type InputEventHandler, type ReactEventHandler } from "react";
import Button from "./Button";
import PageButton from "./PageButton";

export default function PaginationDemo() {
    const [itemPerPage, setItemPerPage] = useState(10)
    const [pageValue, setPageValue] = useState<number | string>(1);
    // const [currentPage, setCurrentPage] = useState(1)



    const paginationProps = { itemsPerPage: itemPerPage, initialPage: 1, totalItems: 85 }
    const paginationValues = usePagination(paginationProps)
    const [activePage, setActivePage] = useState(1);


    const handlePageButton = (page:number) => {
        setActivePage(page)
        setPageValue(page)
        paginationValues.setPageNumber(page)
    }

    const handlePageValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        let p = parseInt(event.target.value, 10)

        if (p) {
            if (p > paginationValues.totalPages) p = paginationValues.totalPages;
            if (p < 0) p = 1;
            setPageValue(p);
            paginationValues.setPageNumber(p)
            setActivePage(p)
            console.log(p)
        } else {
            setPageValue("")
            paginationValues.setPageNumber(1)
            setActivePage(1)
        }
    }


    const setItemPerPageFunction = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setItemPerPage(Number(e.target.value))
        console.log(e.target.value)
    }

    const prevPage = () => {
        if (paginationValues.canPrevPage) {
            paginationValues.prevPage()
             setActivePage(activePage - 1)
        setPageValue(Number(pageValue) - 1)
    }
}

    const nextPage = () => {
        if (paginationValues.canNextPage) {
            paginationValues.nextPage()
               setActivePage(activePage + 1)
        setPageValue(Number(pageValue) + 1)

    }
    }
    if (Number(pageValue) > paginationValues.totalPages) {
        const pages = paginationValues.totalPages
        setPageValue(pages)
        paginationValues.setPageNumber(pages)
    }
    console.log(paginationValues.itemsOnCurrentPage)
    return (
        <>
            <h1>Pagination Demo</h1>
            <div className="flex justify-around ">
                <div>
                    <p>Items per page</p>
                    <select value={itemPerPage} onChange={setItemPerPageFunction} name="itemsPerPage" id="itemsPerPage">
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={15}>15</option>
                        <option value={20}>20</option>
                    </select>
                </div>
                <p>Total Items:{paginationProps.totalItems}</p>
            </div>
            <ItemMaker startIndex={paginationValues.startIndex} itemsOnCurrentPage={paginationValues.itemsOnCurrentPage} />
            <div className="flex justify-around">
                <Button name="Previous Page" handler={prevPage} />
                <p>Page
                    <input value={pageValue} onChange={handlePageValueChange} min={1} max={paginationValues.totalPages} type="number" placeholder={JSON.stringify(pageValue)}></input>
                    of {paginationValues.totalPages}</p>
                <Button name="Next Page" handler={nextPage} />
            </div>
            <div>
                <p>Showing items {paginationValues.startIndex + 1} - {paginationValues.endIndex + 1} (Total on this page: {paginationValues.itemsOnCurrentPage})</p>
                <PageButton activePage={activePage} handler={handlePageButton} totalPages={paginationValues.totalPages} />
            </div>
            <hr className = "m-4"></hr>
        </>
    )
}