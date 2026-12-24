// Define the pagination parameters.
interface PaginationOptions {
  page: number;
  limit: number;
}

// Calculate pagination values.
const getPagination = (
  page: number,
  limit: number,
): PaginationOptions & { skip: number } => {
  const skip = (page - 1) * limit;

  return {
    page,
    limit,
    skip,
  };
};

export default getPagination;
