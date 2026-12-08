
import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  Divider,
  Flex,
} from "@chakra-ui/react";

import {
  FiGrid,
  FiActivity,
  FiBarChart2,
  FiTruck,
  FiCpu,
  FiClock,
  FiNavigation,
} from "react-icons/fi";

import { NavLink, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Overview", path: "/", icon: FiGrid },
  { name: "Demand Prediction", path: "/prediction", icon: FiActivity },
  { name: "Demand Analytics", path: "/analytics", icon: FiBarChart2 },
  { name: "Fleet Planning", path: "/fleet-planning", icon: FiTruck },
  { name: "Model Insights", path: "/model-insights", icon: FiCpu },
  { name: "Prediction History", path: "/history", icon: FiClock },
];

function Sidebar() {
  const location = useLocation();

  return (
    <Flex
      direction="column"
      position="fixed"
      left="0"
      top="0"
      h="100vh"
      w={{ base: "220px", md: "250px" }}
      bg="#111827"
      color="white"
      px={4}
      py={6}
      zIndex="1000"
      borderRight="1px solid"
      borderColor="#273449"
    >
      {/* Logo */}
      <HStack spacing={3} px={2} mb={10}>
        <Flex
          w="42px"
          h="42px"
          bg="#2563EB"
          borderRadius="xl"
          align="center"
          justify="center"
        >
          <Icon as={FiNavigation} boxSize={6} color="white" />
        </Flex>

        <Box>
          <Text fontSize="lg" fontWeight="bold" letterSpacing="0.3px">
            CityRide AI
          </Text>
          <Text fontSize="xs" color="gray.400">
            Urban Mobility Intelligence
          </Text>
        </Box>
      </HStack>

      {/* Navigation */}
      <Text
        fontSize="xs"
        fontWeight="semibold"
        color="gray.500"
        px={3}
        mb={3}
        letterSpacing="1.2px"
      >
        MAIN MENU
      </Text>

      <VStack align="stretch" spacing={2}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <NavLink key={item.path} to={item.path}>
              <HStack
                px={3}
                py={3}
                borderRadius="lg"
                spacing={3}
                bg={isActive ? "#2563EB" : "transparent"}
                color={isActive ? "white" : "gray.400"}
                _hover={{
                  bg: isActive ? "#2563EB" : "#1F2937",
                  color: "white",
                }}
                transition="0.2s"
              >
                <Icon as={item.icon} boxSize={5} />

                <Text fontSize="sm" fontWeight={isActive ? "semibold" : "medium"}>
                  {item.name}
                </Text>
              </HStack>
            </NavLink>
          );
        })}
      </VStack>

      <Box flex="1" />

      <Divider borderColor="#374151" mb={4} />

      {/* Footer */}
      <Box px={2}>
        <Text fontSize="xs" color="gray.400">
          PROJECT
        </Text>
        <Text fontSize="sm" fontWeight="medium" mt={1}>
          Smart Bike Demand System
        </Text>
        <Text fontSize="xs" color="gray.500" mt={2}>
          Machine Learning Powered
        </Text>
      </Box>
    </Flex>
  );
}

export default Sidebar;
