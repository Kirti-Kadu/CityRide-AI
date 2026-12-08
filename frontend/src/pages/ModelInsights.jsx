
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box, Heading, Text, VStack, HStack, SimpleGrid,
  Badge, Spinner, Table, Thead, Tbody, Tr, Th, Td
} from "@chakra-ui/react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip
} from "recharts";

const ML_API = "http://localhost:8000";

function ModelInsights() {
  const [models, setModels] = useState([]);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [evaluationRes, featureRes] = await Promise.all([
          axios.get(`${ML_API}/model-evaluation`),
          axios.get(`${ML_API}/feature-importance`)
        ]);

        const evaluationData = evaluationRes.data;
        const featureData = featureRes.data;

        setModels(
          Array.isArray(evaluationData)
            ? evaluationData
            : evaluationData.results || evaluationData.models || []
        );

        const rawFeatures = Array.isArray(featureData)
          ? featureData
          : featureData.feature_importance ||
            featureData.importance ||
            featureData.features ||
            [];

        const normalizedFeatures = rawFeatures.map((item) => ({
          feature: item.feature || item.name || item.feature_name || "Feature",
          importance: Number(item.importance ?? item.value ?? item.score ?? 0)
        }));

        setFeatures(normalizedFeatures.sort((a, b) => b.importance - a.importance));
      } catch (err) {
        console.error("Model insights fetching failed:", err);
        setError("Unable to load model insights. Check that FastAPI is running and its endpoints are available.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const bestModel = models.length
    ? [...models].sort((a, b) => Number(b.r2) - Number(a.r2))[0]
    : null;

  if (loading) return <HStack py={20} justify="center"><Spinner /><Text>Loading model insights...</Text></HStack>;

  return (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Heading size="lg" color="#172033">Model Insights & Explainability</Heading>
        <Text color="gray.500" fontSize="sm" mt={2}>
          Understand model performance and the features influencing bike demand predictions.
        </Text>
      </Box>

      {error && <Box bg="red.50" p={4} borderRadius="lg"><Text color="red.600" fontSize="sm">{error}</Text></Box>}

      {bestModel && (
        <Box bg="blue.50" p={5} borderRadius="xl" border="1px solid" borderColor="blue.100">
          <Badge colorScheme="blue" mb={3}>Best performing model by R²</Badge>
          <Heading size="lg" color="blue.800">{bestModel.model}</Heading>
          <Text color="blue.800" fontSize="sm" mt={2}>
            R² Score: {Number(bestModel.r2).toFixed(4)} · MAE: {Number(bestModel.mae).toFixed(2)} · RMSE: {Number(bestModel.rmse).toFixed(2)}
          </Text>
          <Text color="blue.800" fontSize="sm" mt={2}>
            Random Forest is the selected model for demand prediction based on your evaluation results.
          </Text>
        </Box>
      )}

      <Box bg="white" p={5} borderRadius="xl" border="1px solid" borderColor="gray.200">
        <Heading size="md" mb={4}>Model Performance Comparison</Heading>

        {models.length ? (
          <Table size="sm" variant="simple">
            <Thead>
              <Tr>
                <Th>Model</Th>
                <Th isNumeric>MAE</Th>
                <Th isNumeric>RMSE</Th>
                <Th isNumeric>R² Score</Th>
              </Tr>
            </Thead>
            <Tbody>
              {models.map((model) => (
                <Tr key={model.model}>
                  <Td fontWeight="medium">
                    {model.model}
                    {model.model === "Random Forest" && (
                      <Badge ml={2} colorScheme="green">Selected</Badge>
                    )}
                  </Td>
                  <Td isNumeric>{Number(model.mae).toFixed(2)}</Td>
                  <Td isNumeric>{Number(model.rmse).toFixed(2)}</Td>
                  <Td isNumeric>{Number(model.r2).toFixed(4)}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        ) : <Text color="gray.500" fontSize="sm">No model evaluation results returned.</Text>}
      </Box>

      {models.length > 0 && (
        <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={5}>
          <Box bg="white" p={5} borderRadius="xl" border="1px solid" borderColor="gray.200">
            <Heading size="md" mb={4}>R² Score Comparison</Heading>
            <Box h="280px">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={models}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="model" tick={{ fontSize: 10 }} />
                  <YAxis domain={["auto", "auto"]} />
                  <Tooltip />
                  <Bar dataKey="r2" name="R² Score" fill="#2563EB" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>

          <Box bg="white" p={5} borderRadius="xl" border="1px solid" borderColor="gray.200">
            <Heading size="md" mb={4}>MAE Comparison</Heading>
            <Box h="280px">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={models}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="model" tick={{ fontSize: 10 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="mae" name="MAE" fill="#7C3AED" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        </SimpleGrid>
      )}

      <Box bg="white" p={5} borderRadius="xl" border="1px solid" borderColor="gray.200">
        <Heading size="md" mb={2}>Global Feature Importance</Heading>
        <Text color="gray.500" fontSize="sm" mb={5}>
          Features ranked by their contribution to the trained Random Forest model.
        </Text>

        {features.length ? (
          <Box h="420px">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={features.slice(0, 15)} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="feature" type="category" width={150} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="importance" name="Importance" fill="#0891B2" radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        ) : (
          <Text color="gray.500" fontSize="sm">
            Feature importance data was not returned in the expected format. Check the `/feature-importance` response structure.
          </Text>
        )}
      </Box>

      <Box bg="purple.50" p={4} borderRadius="lg">
        <Text color="purple.800" fontSize="sm">
          Feature importance shows how the model uses features overall. It does not prove that a feature causes demand to increase or decrease. Individual SHAP explanations are available after a prediction.
        </Text>
      </Box>
    </VStack>
  );
}

export default ModelInsights;
