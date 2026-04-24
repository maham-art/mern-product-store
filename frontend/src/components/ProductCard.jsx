import { Box, HStack, Heading, IconButton, Image, Text, useColorModeValue, useToast,
    Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, ModalFooter,
    Button, Input, VStack, useDisclosure } from "@chakra-ui/react"; // ✅ added modal imports
import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import { useProductStore } from "../store/product";
import { useState } from "react"; // ✅ added

const ProductCard = ({ product }) => {
    const textColor = useColorModeValue("gray.600", "gray.200");
    const bg = useColorModeValue("white", "gray.800");
    const { deleteProduct, updateProduct } = useProductStore(); // ✅ added updateProduct
    const toast = useToast();
    const { isOpen, onOpen, onClose } = useDisclosure(); // ✅ added
    const [updatedProduct, setUpdatedProduct] = useState({ // ✅ added
        name: product.name,
        price: product.price,
        image: product.image,
    });

    const handleDeleteProduct = async (pid) => {
        const { success, message } = await deleteProduct(pid);
        if (!success) {
            toast({ title: "Error", description: message, status: "error", duration: 3000, isClosable: true });
        } else {
            toast({ title: "Success", description: message, status: "success", duration: 3000, isClosable: true });
        }
    };

    const handleUpdateProduct = async () => { // ✅ added
        const { success, message } = await updateProduct(product._id, updatedProduct);
        if (!success) {
            toast({ title: "Error", description: message, status: "error", duration: 3000, isClosable: true });
        } else {
            toast({ title: "Success", description: "Product updated", status: "success", duration: 3000, isClosable: true });
            onClose();
        }
    };

    return (
        <Box
            shadow="lg"
            rounded="lg"
            overflow="hidden"
            transition="all 0.3s"
            _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
            bg={bg}
        >
            <Image src={product.image} alt={product.name} h={48} w="full" objectFit="cover" />

            <Box p={4}>
                <Heading as="h3" size="md" mb={2}>{product.name}</Heading>
                <Text fontWeight="bold" fontSize="xl" color={textColor} mb={4}>
                    ${product.price}
                </Text>

                <HStack spacing={2}>
                    <IconButton icon={<EditIcon />} colorScheme="blue" onClick={onOpen} /> {/* ✅ added onClick */}
                    <IconButton icon={<DeleteIcon />} onClick={() => handleDeleteProduct(product._id)} colorScheme="red" />
                </HStack>
            </Box>

            {/* ✅ added Modal */}
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Update Product</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack spacing={4}>
                            <Input placeholder="Product Name" value={updatedProduct.name}
                                onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })} />
                            <Input placeholder="Price" type="number" value={updatedProduct.price}
                                onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })} />
                            <Input placeholder="Image URL" value={updatedProduct.image}
                                onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })} />
                        </VStack>
                    </ModalBody>
                    <ModalFooter>
                        <Button colorScheme="blue" mr={3} onClick={handleUpdateProduct}>Update</Button>
                        <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );
};

export default ProductCard;