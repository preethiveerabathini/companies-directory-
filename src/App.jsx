// src/App.jsx
import React, { useEffect, useMemo, useState } from 'react'
import { Box, Container, Heading, SimpleGrid, Spinner, Center, Text, HStack, IconButton } from '@chakra-ui/react'
import { ArrowBackIcon, ArrowForwardIcon } from '@chakra-ui/icons'
import Filters from './components/Filters'
import CompanyCard from './components/CompanyCard'
import CompanyTable from './components/CompanyTable'

export default function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({ q: '', location: '', industry: '', sort: '' })
  const [page, setPage] = useState(1)
  const pageSize = 6

  useEffect(() => {
    setLoading(true)
    setError(null)

   
    fetch('/data/companies.json')
  .then(res => {
    if (!res.ok) throw new Error("Server error")
    return res.json()
  })
  .then(json => {
    setData(json)
    setLoading(false)
  })
  .catch((err) => {
    setError(err.message || 'Failed to load companies')
    setLoading(false)
  })

  }, [])

  const uniqueLocations = useMemo(() => [...new Set(data.map(d => d.location))], [data])
  const uniqueIndustries = useMemo(() => [...new Set(data.map(d => d.industry))], [data])

  const filtered = useMemo(() => {
    let out = [...data]
    if (filters.q) {
      const q = filters.q.toLowerCase()
      out = out.filter(c => c.name.toLowerCase().includes(q))
    }
    if (filters.location) out = out.filter(c => c.location === filters.location)
    if (filters.industry) out = out.filter(c => c.industry === filters.industry)

    if (filters.sort === 'name_asc') out.sort((a,b)=>a.name.localeCompare(b.name))
    if (filters.sort === 'name_desc') out.sort((a,b)=>b.name.localeCompare(a.name))
    if (filters.sort === 'founded_desc') out.sort((a,b)=>b.founded - a.founded)
    if (filters.sort === 'founded_asc') out.sort((a,b)=>a.founded - b.founded)

    return out
  }, [data, filters])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  useEffect(() => { if (page > totalPages) setPage(1) }, [totalPages])

  const paged = useMemo(() => filtered.slice((page-1)*pageSize, page*pageSize), [filtered, page])

  return (
    <Container maxW='container.lg' py={6}>
      <Heading mb={4}>Companies Directory</Heading>

      <Filters
        filters={filters}
        setFilters={setFilters}
        uniqueLocations={uniqueLocations}
        uniqueIndustries={uniqueIndustries}
        onReset={() => setFilters({ q: '', location: '', industry: '', sort: '' })}
      />

      {loading ? (
        <Center py={12}><Spinner size='xl' /></Center>
      ) : error ? (
        <Center py={12} flexDir="column" gap={4}>
        <Text color="red.500">{error}</Text>
        <Button colorScheme="red" onClick={() => window.location.reload()}>
         Retry
        </Button>
        </Center>

      ) : (
        <Box>
          <Box display={{ base: 'block', md: 'none' }}>
            {paged.length === 0 ? (
            <Center py={10}>
            <Text>No companies match the filters.</Text>
            </Center>
  ) : (
           <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4} mb={4}>
            {paged.map(c => <CompanyCard key={c.id} company={c} />)}
           </SimpleGrid>
  )}
</Box>


          <Box display={{ base: 'none', md: 'block' }} mb={4}>
            <CompanyTable companies={filtered} />
          </Box>

          <HStack justify='center' mt={4} spacing={4}>
            <IconButton aria-label='prev' icon={<ArrowBackIcon />} onClick={() => setPage(p => Math.max(1, p-1))} />
            <Text>Page {page} / {totalPages}</Text>
            <IconButton aria-label='next' icon={<ArrowForwardIcon />} onClick={() => setPage(p => Math.min(totalPages, p+1))} />
          </HStack>
        </Box>
      )}

      
    </Container>
  )
}