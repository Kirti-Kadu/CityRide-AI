
import { Flex, Box, Text, HStack, Badge, Icon } from "@chakra-ui/react";
import { FiActivity, FiWifi } from "react-icons/fi";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/": "Overview",
  "/prediction": "Demand Prediction",
  "/analytics": "Demand Analytics",
  "/fleet-planning": "Fleet Planning",
  "/model-insights": "Model Insights",
  "/history": "Prediction History",
};

function Header() {
  const location = useLocation();

  const title = pageTitles[location.pathname] || "CityRide AI";

  return (
    <Flex
      w="100%"
      minH="76px"
      align="center"
      justify="space-between"
      px={{ base: 4, md: 8 }}
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.200"
      position="sticky"
      top="0"
      zIndex="10"
    >
      <Box>
        <Text fontSize="xl" fontWeight="bold" color="#111827">
          {title}
        </Text>
        <Text fontSize="xs" color="gray.500" mt={1}>
          Smart Urban Mobility Intelligence Platform
        </Text>
      </Box>

      <HStack spacing={3}>
        <Badge
          colorScheme="green"
          px={3}
          py={2}
          borderRadius="full"
          display="flex"
          alignItems="center"
          gap={2}
        >
          <Icon as={FiWifi} />
          ML System
        </Badge>

        <Flex
          w="38px"
          h="38px"
          borderRadius="full"
          bg="#EFF6FF"
          align="center"
          justify="center"
        >
          <Icon as={FiActivity} color="#2563EB" boxSize={5} />
        </Flex>
      </HStack>
    </Flex>
  );
}

export default Header;
