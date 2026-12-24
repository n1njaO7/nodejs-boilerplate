// Define the pagination parameters.
interface PaginationOptions {
  page: number;
  limit: number;
}

// Define pagination metadata.
interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

// Calculate pagination values.
export const getPagination = (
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

// Generate pagination metadata.
export const getPaginationMeta = (
  total: number,
  page: number,
  limit: number,
): PaginationMeta => {
  const totalPages = Math.ceil(total / limit);

  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};
