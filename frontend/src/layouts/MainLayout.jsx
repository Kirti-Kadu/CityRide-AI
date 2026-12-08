
import { Box, Flex } from "@chakra-ui/react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function MainLayout({ children }) {
  return (
    <Flex minH="100vh" bg="#F5F7FB">
      <Sidebar />

      <Box
        flex="1"
        ml={{ base: "220px", md: "250px" }}
        minW="0"
      >
        <Header />

        <Box
          p={{ base: 4, md: 8 }}
          maxW="1600px"
          mx="auto"
        >
          {children}
        </Box>
      </Box>
    </Flex>
  );
}

export default MainLayout;
