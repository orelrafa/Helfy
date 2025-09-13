function Pagination({ currentPage, totalPages, onPrevious, onNext }) {
  return (
    <div className="pagination">
      <button onClick={onPrevious} disabled={currentPage === 1}>
        &lt; Previous
      </button>
      <button onClick={onNext} disabled={currentPage === totalPages}>
        Next &gt;
      </button>
    </div>
  );
}

export default Pagination;
