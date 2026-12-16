import "../components/shop/ShopSecondSection.css";

function setPageNumber(current, total) {
  //If there are only 5 or fewer pages,
  //show everything.
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  //Beginning
  if (current <= 3) {
    return [1, 2, 3, 4, "...", total];
  }
  //End
  if (current >= total - 2) {
    return [1, "...", total - 3, total - 2, total - 1, total];
  }
  //Middle
  return [1, "...", current - 1, current, current + 1, "...", total];
}

function Pagination({ currentPage, totalPage, clickPageChange }) {
  const pages = setPageNumber(currentPage, totalPage);
  return (
    <div className="pagination">
      <button
        className="previous-btn"
        disabled={currentPage === 1}
        onClick={() => clickPageChange(currentPage - 1)}
      >
        {"<"}
      </button>

      {pages.map((page, index) =>
        page === "..." ? (
          <span key={`dots-${index}`} className="page-btn-dots">
            ...
          </span>
        ) : (
          <button
            key={page}
            className={`page-btn ${
              page === currentPage ? "activePageBtn" : ""
            }`}
            onClick={() => clickPageChange(page)}
          >
            {page}
          </button>
        ),
      )}

      <button
        className="next-btn"
        disabled={currentPage === totalPage}
        onClick={() => clickPageChange(currentPage + 1)}
      >
        {">"}
      </button>
    </div>
  );
}
export default Pagination;
