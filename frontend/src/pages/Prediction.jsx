
import { useState } from "react";
import axios from "axios";
import {
  Box, Grid, Heading, Text, VStack, HStack, SimpleGrid,
  FormControl, FormLabel, Input, Select, Button, Badge,
  Spinner, Alert, AlertIcon, Divider
} from "@chakra-ui/react";

const initialForm = {
  season: 2, yr: 1, mnth: 7, hr: 8, holiday: 0,
  weekday: 2, workingday: 1, weathersit: 1,
  temp: 0.5, atemp: 0.48, hum: 0.6, windspeed: 0.2
};

const fields = [
  { key: "season", label: "Season", options: [["1", "Spring"], ["2", "Summer"], ["3", "Fall"], ["4", "Winter"]] },
  { key: "yr", label: "Year", options: [["0", "2011"], ["1", "2012"]] },
  { key: "mnth", label: "Month", options: Array.from({ length: 12 }, (_, i) => [String(i + 1), new Date(2000, i).toLocaleString("en", { month: "long" })]) },
  { key: "hr", label: "Hour", options: Array.from({ length: 24 }, (_, i) => [String(i), `${String(i).padStart(2, "0")}:00`]) },
  { key: "holiday", label: "Holiday", options: [["0", "No"], ["1", "Yes"]] },
  { key: "weekday", label: "Weekday", options: [["0", "Sunday"], ["1", "Monday"], ["2", "Tuesday"], ["3", "Wednesday"], ["4", "Thursday"], ["5", "Friday"], ["6", "Saturday"]] },
  { key: "workingday", label: "Working Day", options: [["0", "No"], ["1", "Yes"]] },
  { key: "weathersit", label: "Weather Situation", options: [["1", "Clear / Few clouds"], ["2", "Mist / Cloudy"], ["3", "Light rain / Snow"], ["4", "Heavy rain / Snow"]] }
];

const numericFields = [
  { key: "temp", label: "Temperature (0–1)" },
  { key: "atemp", label: "Feels-like Temperature (0–1)" },
  { key: "hum", label: "Humidity (0–1)" },
  { key: "windspeed", label: "Wind Speed (0–1)" }
];

function Prediction() {
  const [form, setForm] = useState(initialForm);
  const [prediction, setPrediction] = useState(null);
  const [explanation, setExplanation] = useState([]);
  const [loading, setLoading] = useState(false);
  const [explainLoading, setExplainLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: Number(value) }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setError("");
    setPrediction(null);
    setExplanation([]);

    try {
      const inputData = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [key, Number(value)])
      );

      const response = await axios.post(
        "http://localhost:5000/api/predict",
        inputData
      );

      const result = Number(response.data.prediction);
      if (!Number.isFinite(result)) {
        throw new Error("Prediction value was not returned by the backend.");
      }

      setPrediction(Math.round(result));

      setExplainLoading(true);
      try {
        const shapResponse = await axios.post(
          "http://localhost:8000/explain",
          inputData
        );

        const data = shapResponse.data;
        const items =
          data.explanation ||
          data.shap_values ||
          data.feature_contributions ||
          data.results ||
          [];

        setExplanation(Array.isArray(items) ? items : []);
      } catch (shapError) {
        console.error("SHAP explanation failed:", shapError);
      } finally {
        setExplainLoading(false);
      }
    } catch (err) {
      console.error("Prediction failed:", err);
      setError(err.response?.data?.detail || err.response?.data?.message || err.message || "Prediction failed. Check that both servers are running.");
    } finally {
      setLoading(false);
    }
  };

  const demandLevel =
    prediction === null ? "" :
    prediction < 300 ? "Low" :
    prediction < 600 ? "Moderate" : "High";

  const demandColor =
    demandLevel === "High" ? "red" :
    demandLevel === "Moderate" ? "orange" : "green";

  return (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Heading size="lg" color="#172033">Bike Demand Prediction</Heading>
        <Text color="gray.500" fontSize="sm" mt={2}>
          Enter hourly weather and calendar conditions to estimate bike rental demand.
        </Text>
      </Box>

      <Grid templateColumns={{ base: "1fr", xl: "1.5fr 1fr" }} gap={6}>
        <Box bg="white" p={6} borderRadius="xl" border="1px solid" borderColor="gray.200">
          <Heading size="md" mb={2}>Prediction Inputs</Heading>
          <Text color="gray.500" fontSize="sm" mb={5}>
            Select the conditions for the hour you want to analyse.
          </Text>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {fields.map((field) => (
              <FormControl key={field.key}>
                <FormLabel fontSize="sm">{field.label}</FormLabel>
                <Select
                  value={form[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  borderRadius="lg"
                >
                  {field.options.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </Select>
              </FormControl>
            ))}

            {numericFields.map((field) => (
              <FormControl key={field.key}>
                <FormLabel fontSize="sm">{field.label}</FormLabel>
                <Input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={form[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  borderRadius="lg"
                />
              </FormControl>
            ))}
          </SimpleGrid>

          <Button
            mt={6}
            colorScheme="blue"
            size="lg"
            w="100%"
            onClick={handlePredict}
            isLoading={loading}
            loadingText="Predicting demand..."
          >
            Predict Bike Demand
          </Button>

          {error && (
            <Alert status="error" mt={4} borderRadius="lg">
              <AlertIcon />
              {error}
            </Alert>
          )}
        </Box>

        <VStack align="stretch" spacing={4}>
          <Box bg="white" p={6} borderRadius="xl" border="1px solid" borderColor="gray.200">
            <Text color="gray.500" fontSize="sm" fontWeight="medium">
              PREDICTED BIKE DEMAND
            </Text>

            {prediction === null ? (
              <VStack py={10} spacing={3}>
                <Text fontSize="4xl" color="gray.300">—</Text>
                <Text color="gray.500" fontSize="sm" textAlign="center">
                  Submit the conditions to generate a prediction.
                </Text>
              </VStack>
            ) : (
              <VStack align="start" mt={5} spacing={3}>
                <Heading fontSize="5xl" color="#2563EB">
                  {prediction}
                </Heading>
                <Text color="gray.500">Estimated bikes required for this hour</Text>
                <Badge colorScheme={demandColor} px={3} py={1} borderRadius="full">
                  {demandLevel} Demand
                </Badge>
                <Divider />
                <Text fontSize="sm" color="gray.600">
                  This is a model estimate based on the selected conditions, not a live rental count.
                </Text>
              </VStack>
            )}
          </Box>

          <Box bg="blue.50" p={5} borderRadius="xl" border="1px solid" borderColor="blue.100">
            <Heading size="sm" color="blue.800" mb={2}>How to read the result</Heading>
            <Text color="blue.800" fontSize="sm">
              The Random Forest model estimates the total number of bike rentals for the selected hour.
              Use this estimate as an input to fleet planning.
            </Text>
          </Box>
        </VStack>
      </Grid>

      {prediction !== null && (
        <Box bg="white" p={6} borderRadius="xl" border="1px solid" borderColor="gray.200">
          <Heading size="md" mb={2}>Individual Prediction Explanation</Heading>
          <Text color="gray.500" fontSize="sm" mb={4}>
            SHAP explains how input features influenced this particular prediction.
          </Text>

          {explainLoading ? (
            <HStack><Spinner size="sm" /><Text fontSize="sm">Generating explanation...</Text></HStack>
          ) : explanation.length > 0 ? (
            <VStack align="stretch" spacing={3}>
              {explanation.map((item, index) => {
                const name = item.feature || item.name || item.feature_name || `Feature ${index + 1}`;
                const value = item.shap_value ?? item.impact ?? item.value;
                return (
                  <HStack key={`${name}-${index}`} justify="space-between">
                    <Text fontSize="sm">{name}</Text>
                    <Badge colorScheme={Number(value) >= 0 ? "green" : "red"}>
                      {Number.isFinite(Number(value)) ? Number(value).toFixed(4) : String(value ?? "—")}
                    </Badge>
                  </HStack>
                );
              })}
            </VStack>
          ) : (
            <Text color="gray.500" fontSize="sm">
              Prediction was successful. A detailed SHAP response was not available in the expected format.
              The global feature importance is available under Model Insights.
            </Text>
          )}
        </Box>
      )}
    </VStack>
  );
}

export default Prediction;
