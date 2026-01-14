import { useQuery  } from "@tanstack/react-query";
import axiosInstance from '../utils/axiosInstance';

// Fetch seller data from API
const fetchSeller = async () => {
    const response = await axiosInstance.get("/api/logged-in-seller");
    return response.data.seller;
};

const useSeller = () => {
    const {
        data: seller,
        isLoading,
        isError,
        refetch,
    } = useQuery({
        queryKey: ['seller'],
        queryFn: fetchSeller,
        staleTime: 1000 * 60 * 5,
        retry: 1,
    });
    
    return { seller, isLoading, isError, refetch };
};

export default useSeller;


// import { useQuery } from "@tanstack/react-query";
// import axiosInstance from "../utils/axiosInstance";

// // Fetch seller data from API and normalize shape
// const fetchSeller = async () => {
//   const response = await axiosInstance.get("/api/logged-in-seller");
//   const rawSeller = response.data?.seller ?? {};

//   return {
//     // Keep original seller data in case you need other fields
//     ...rawSeller,
//     shop: {
//       name: rawSeller?.shop?.name ?? "",
//       address: rawSeller?.shop?.address ?? "",
//     },
//   };
// };

// const useSeller = () => {
//   const {
//     data: seller = { shop: { name: "", address: "" } }, // default shape
//     isLoading,
//     isError,
//     refetch,
//   } = useQuery({
//     queryKey: ["seller"],
//     queryFn: fetchSeller,
//     staleTime: 1000 * 60 * 5,
//     retry: 1,
//   });

//   return { seller, isLoading, isError, refetch };
// };

// export default useSeller;
