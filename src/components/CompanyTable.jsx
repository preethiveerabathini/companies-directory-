import React from 'react'
import { Table, Thead, Tbody, Tr, Th, Td, Box, Text } from '@chakra-ui/react'

export default function CompanyTable({ companies }) {
  if (!companies.length) return <Text>No companies match the filters.</Text>
  return (
    <Box overflowX='auto'>
      <Table variant='simple' size='sm'>
        <Thead>
          <Tr>
            <Th>Name</Th>
            <Th>Industry</Th>
            <Th>Location</Th>
            <Th isNumeric>Employees</Th>
            <Th>Founded</Th>
          </Tr>
        </Thead>
        <Tbody>
          {companies.map(c => (
            <Tr key={c.id}>
              <Td>{c.name}</Td>
              <Td>{c.industry}</Td>
              <Td>{c.location}</Td>
              <Td isNumeric>{c.employees}</Td>
              <Td>{c.founded}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  )
}