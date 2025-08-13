import { useEffect, useRef, useState } from "react";
import { MagnifyingGlassIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "components/table";
import { Input, InputGroup } from "components/input";
import TableNoData from "components/no-data-palceholders/NoTableData";
import TableSkeleton from "components/skeltons/tableSkelton";
import Pagination from "../common/Pagination";
import { Heading } from "components/heading";
import documentsService from "./documents.service";

const Document = () => {
  const header = ["Id", "Document", "Type", "Created At", "Updated At"];

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const limit = 10;

  const lastQueryRef = useRef({});

  const fetchDocuments = async (currentPage = 1, search = "") => {
    const query = { limit, page: currentPage };
    if (search) query.search = search;

    if (JSON.stringify(query) === JSON.stringify(lastQueryRef.current)) {
      return;
    }
    lastQueryRef.current = query;

    setLoading(true);
    try {
      const res = await documentsService.getAllDocuments(query);
      setDocuments(res?.results || []);
      setTotalResults(res?.totalResults || 0);
    } catch (error) {
      console.error("Error fetching documents", error);
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments(page, searchTerm);
  }, [page]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchDocuments(1, searchTerm);
      setPage(1);
    }, 600);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleSearchChange = (e) => {
    setPage(1);
    setSearchTerm(e.target.value);
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div className="max-sm:w-full sm:flex-1">
          <Heading>Documents</Heading>
        </div>
      </div>

     <div className="mb-4 rounded-md bg-white mt-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            {/* Search */}
            <InputGroup className="w-72">
              <MagnifyingGlassIcon className="text-gray-400" />
              <Input
                name="search"
                placeholder="Search documents…"
                aria-label="Search"
                value={searchTerm}
                onChange={handleSearchChange}
                className="placeholder:text-gray-400"
              />
            </InputGroup>
          </div>

          {/* Pagination */}
          <Pagination
            page={page}
            limit={limit}
            totalResults={totalResults}
            onPageChange={(newPage) => setPage(newPage)}
          />
        </div>
      </div>

      {loading ? (
        <TableSkeleton columns={header.length} rows={5} />
      ) : (
        <Table
          bleed
          className="overflow-x-auto border border-gray-200 m-2 rounded-md w-full"
        >
          <TableHead>
            <TableRow>
              {header.map((item, index) => (
                <TableHeader key={index} className="text-left">
                  {item}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {documents.length > 0 ? (
              documents.map((doc) => (
                <TableRow key={doc._id}>
                  <TableCell>{doc._id}</TableCell>
                  <TableCell>
                    <a
                      href={doc.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      View
                    </a>
                  </TableCell>
                  <TableCell>{doc.documentType || "—"}</TableCell>
                  <TableCell>
                    {doc.createdAt
                      ? new Date(doc.createdAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                  <TableCell>
                    {doc.updatedAt
                      ? new Date(doc.updatedAt).toLocaleDateString()
                      : "—"}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={header.length} className="text-center py-4">
                  <TableNoData />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </>
  );
};

export default Document;
