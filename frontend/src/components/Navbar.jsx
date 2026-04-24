import React from 'react'
import { Container, Flex, Text, HStack, Button } from "@chakra-ui/react"; 
import { useColorMode } from '@chakra-ui/react';
import { IoMoon } from "react-icons/io5"; 
import { LuSun } from "react-icons/lu"; 
import { Link } from "react-router-dom"; 
import { LuSquarePlus } from "react-icons/lu"; // ✅ replaced PlusSquareIcon

const Navbar = () => { 

    const { colorMode, toggleColorMode } = useColorMode(); 

    return <Container maxW={"1140px"} px={4}> 
        <Flex
            h={16}
            alignItems={"center"}       
            justifyContent={"space-between"}
            flexDir={{
                base: "column",
                sm: "row"
            }}
        >
            <Text
                fontSize={{ base: "22px", sm: "22px" }} 
                fontWeight={"bold"}
                textTransform={"uppercase"}
                textAlign={"center"}
                bgGradient={"linear(to-r, cyan.400, blue.500)"}  
                bgClip={"text"}
            >
                <Link to={"/"}> Product Store 🛒 </Link> 
            </Text>

            <HStack spacing={2} alignItems={"center"}> 
                <Link to={"/create"}>
                    <LuSquarePlus size={20} /> {/* ✅ replaced PlusSquareIcon */}
                </Link>
                <Button onClick={toggleColorMode}>
                    {colorMode === "light" ? <IoMoon size="20" /> : <LuSun size="20" />}
                </Button>
            </HStack>

        </Flex>
    </Container>
}

export default Navbar;