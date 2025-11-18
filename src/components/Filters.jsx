import React from 'react'
import { Box, Input, Select, HStack, Button } from '@chakra-ui/react'

export default function Filters({ filters, setFilters, uniqueLocations, uniqueIndustries, onReset }) {
  const update = (key, value) => setFilters(prev => ({ ...prev, [key]: value }))

  return (
    <Box mb={4}>
      <HStack spacing={3} flexWrap="wrap">
        <Input
          placeholder="Search by company name..."
          value={filters.q}
          onChange={e => update('q', e.target.value)}
          width={["100%","40%","30%"]}
        />

        <Select placeholder="All locations" value={filters.location} onChange={e => update('location', e.target.value)} width={["100%","30%","20%"]}>
          {uniqueLocations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </Select>

        <Select placeholder="All industries" value={filters.industry} onChange={e => update('industry', e.target.value)} width={["100%","30%","20%"]}>
          {uniqueIndustries.map(ind => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </Select>

        <Select value={filters.sort} onChange={e => update('sort', e.target.value)} width={["100%","30%","18%"]}>
          <option value="">Sort</option>
          <option value="name_asc">Name A–Z</option>
          <option value="name_desc">Name Z–A</option>
          <option value="founded_desc">Newest</option>
          <option value="founded_asc">Oldest</option>
        </Select>

        <Button onClick={onReset} colorScheme="gray">Reset</Button>
      </HStack>
    </Box>
  )
}