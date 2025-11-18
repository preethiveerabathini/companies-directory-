import React from 'react'
import { Box, Text, Badge, VStack } from '@chakra-ui/react'

export default function CompanyCard({ company }) {
  return (
    <Box borderWidth={1} borderRadius='lg' p={4} boxShadow='sm' minW='220px'>
      <VStack align='start'>
        <Text fontWeight='bold' fontSize='lg'>{company.name}</Text>
        <Badge colorScheme='teal'>{company.industry}</Badge>
        <Text fontSize='sm'>{company.location}</Text>
        <Text fontSize='sm'>Employees: {company.employees}</Text>
        <Text fontSize='sm'>Founded: {company.founded}</Text>
      </VStack>
    </Box>
  )
}