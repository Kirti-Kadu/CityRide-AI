
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Box, Heading, Text, VStack, HStack, Input, Badge,
  Spinner, Table, Thead, Tbody, Tr, Th, Td,
  TableContainer, Select
} from "@chakra-ui/react";

function PredictionHistory() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("http://localhost:5000/api/history");
      setHistory(response.data.history || []);
    } catch (err) {
      console.error("History fetching failed:", err);
      setError("Unable to fetch prediction history. Check your Node backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getLevel = (demand) => {
    if (demand < 300) return "Low";
    if (demand < 600) return "Moderate";
    return "High";
  };

  const filteredHistory = useMemo(() => {
    return history.filter((item) => {
      const demand = Number(item.predictedDemand) || 0;
      const level = getLevel(demand);

      const matchesSearch =
        String(item.predictedDemand ?? "").includes(search) ||
        String(item.hr ?? "").includes(search) ||
        String(item.mnth ?? "").includes(search);

      const matchesLevel =
        levelFilter === "All" || level === levelFilter;

      return matchesSearch && matchesLevel;
    });
  }, [history, search, levelFilter]);

  const formatDate = (date) => {
    if (!date) return "—";
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime())
      ? "—"
      : parsed.toLocaleString("en-IN");
  };

  return (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Heading size="lg" color="#172033">Prediction History</Heading>
        <Text color="gray.500" fontSize="sm" mt={2}>
          Review and search previously saved bike demand predictions.
        </Text>
      </Box>

      <HStack spacing={4} flexWrap="wrap">
        <Box bg="white" p={4} borderRadius="lg" border="1px solid" borderColor="gray.200">
          <Text fontSize="xs" color="gray.500">Total records</Text>
          <Heading size="lg" mt={1}>{history.length}</Heading>
        </Box>

        <Box bg="white" p={4} borderRadius="lg" border="1px solid" borderColor="gray.200">
          <Text fontSize="xs" color="gray.500">Filtered records</Text>
          <Heading size="lg" mt={1}>{filteredHistory.length}</Heading>
        </Box>
      </HStack>

      <Box bg="white" p={5} borderRadius="xl" border="1px solid" borderColor="gray.200">
        <HStack
          justify="space-between"
          align={{ base: "stretch", md: "center" }}
          flexDirection={{ base: "column", md: "row" }}
          spacing={3}
          mb={5}
        >
          <Box>
            <Heading size="md">Saved Predictions</Heading>
            <Text fontSize="xs" color="gray.500" mt={1}>
              Search by demand value, hour or month.
            </Text>
          </Box>

          <HStack flex={1} maxW={{ md: "480px" }} spacing={3}>
            <Input
              placeholder="Search predictions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select
              maxW="150px"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
            >
              <option value="All">All levels</option>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High</option>
            </Select>
          </HStack>
        </HStack>

        {loading ? (
          <HStack justify="center" py={12}>
            <Spinner />
            <Text color="gray.500">Loading prediction records...</Text>
          </HStack>
        ) : error ? (
          <Text color="red.500" py={6}>{error}</Text>
        ) : filteredHistory.length === 0 ? (
          <Text color="gray.500" textAlign="center" py={12}>
            No matching prediction records found.
          </Text>
        ) : (
          <TableContainer>
            <Table size="sm">
              <Thead>
                <Tr>
                  <Th>Date & Time</Th>
                  <Th>Hour</Th>
                  <Th>Month</Th>
                  <Th isNumeric>Predicted Demand</Th>
                  <Th>Demand Level</Th>
                </Tr>
              </Thead>

              <Tbody>
                {filteredHistory.map((item, index) => {
                  const demand = Math.round(Number(item.predictedDemand) || 0);
                  const level = getLevel(demand);

                  return (
                    <Tr key={item._id || index}>
                      <Td fontSize="xs">{formatDate(item.createdAt)}</Td>
                      <Td>{String(item.hr ?? "—").padStart(2, "0")}:00</Td>
                      <Td>{item.mnth ?? "—"}</Td>
                      <Td isNumeric fontWeight="bold">{demand} bikes</Td>
                      <Td>
                        <Badge
                          colorScheme={
                            level === "High" ? "red" :
                            level === "Moderate" ? "orange" : "green"
                          }
                        >
                          {level}
                        </Badge>
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </VStack>
  );
}

export default PredictionHistory;
