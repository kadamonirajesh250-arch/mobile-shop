// components/Navbar.jsx
"use client";
import React from "react";
import {
  Box,
  HStack,
  VStack,
  Link,
  IconButton,
  useColorMode,
  useColorModeValue,
  Spacer,
  Badge,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Image,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Divider,
  Button,
} from "@chakra-ui/react";
import { Sun, Moon, ShoppingCart, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Get cart items from store
  const cart = useCartStore((state) => state.cart);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Box
      bg={"bg"}
      px={8}
      py={4}
      shadow="sm"
      position="sticky"
      top={0}
      zIndex={10}
      w={"full"}
    >
      <HStack spacing={8} alignItems="center">
        {/* Logo */}
        <Link as={RouterLink} to="/" style={{ textDecoration: "none" }}>
          <HStack spacing={1} cursor="pointer">
            <Image src="/logo/ecommerce-logo.svg" boxSize="30px" />
            <Text fontWeight="bold" fontSize="lg" color="primary">
              Bawazeer Mobile Point
            </Text>
          </HStack>
        </Link>

        {/* Links */}
        <HStack spacing={5}>
          <Link
            as={RouterLink}
            to={"/"}
            color={"text"}
            _hover={{ textDecoration: "underline" }}
            fontWeight={"semibold"}
          >
            Home
          </Link>
          <Link
            as={RouterLink}
            to={"/products"}
            color={"text"}
            _hover={{ textDecoration: "underline" }}
            fontWeight={"semibold"}
          >
            Products
          </Link>
          <Link
            onClick={onOpen}
            color={"text"}
            _hover={{ textDecoration: "underline", cursor: "pointer" }}
            fontWeight={"semibold"}
          >
            Details
          </Link>
          <Link
            onClick={onOpen}
            color={"text"}
            _hover={{ textDecoration: "underline", cursor: "pointer" }}
            fontWeight={"semibold"}
          >
            Location
          </Link>
        </HStack>

        {/* Location Badge */}
        <HStack
          spacing={1}
          color={useColorModeValue("gray.600", "gray.300")}
          fontSize="sm"
          bg={useColorModeValue("gray.100", "gray.700")}
          px={3}
          py={1.5}
          borderRadius="full"
          cursor="pointer"
          transition="all 0.2s"
          _hover={{ bg: useColorModeValue("gray.200", "gray.600") }}
          onClick={onOpen}
        >
          <MapPin size={15} />
          <Text fontWeight="semibold" fontSize="xs">
            India
          </Text>
        </HStack>

        <Spacer />

        {/* Cart Icon with Badge */}
        <Box position="relative">
          <IconButton
            aria-label="Cart"
            icon={<ShoppingCart size={20} />}
            variant="ghost"
            as={RouterLink}
            to="/cart" // navigate to cart page
          />
          {totalItems > 0 && (
            <Badge
              position="absolute"
              top="-1"
              right="-1"
              bg="brand.300"
              color="white"
              rounded="full"
              fontSize="0.7rem"
              px={2}
            >
              {totalItems}
            </Badge>
          )}
        </Box>

        {/* Dark/Light mode toggle */}
        <IconButton
          aria-label="Toggle theme"
          icon={colorMode === "light" ? <Moon size={20} /> : <Sun size={20} />}
          onClick={toggleColorMode}
          variant="ghost"
        />
      </HStack>

      {/* Store Info Modal */}
      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay backdropFilter="blur(5px)" />
        <ModalContent bg={useColorModeValue("white", "gray.800")} borderRadius="2xl">
          <ModalHeader color="primary" fontSize="xl" fontWeight="bold">🏪 Bawazeer Mobile Point</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack align="stretch" spacing={4} pb={4}>
              <Box>
                <HStack spacing={2} color="primary" mb={2}>
                  <MapPin size={18} />
                  <Text fontWeight="bold" fontSize="md">Our Location</Text>
                </HStack>
                <Text color="text" fontSize="sm" pl={6} fontWeight="semibold">
                  Bawazeer Mobile Point (B.M.P)
                </Text>
                <Text color="text" fontSize="xs" pl={6} mt={1}>
                  # 12-10, Shop No. 54, Pulimamidi Road, Maheshwaram "X" Road, R.R. Dist - 501359 (T.S.)
                </Text>
                <Button
                  mt={3}
                  size="sm"
                  colorScheme="pink"
                  variant="outline"
                  rounded="full"
                  leftIcon={<MapPin size={14} />}
                  as="a"
                  href="https://maps.google.com/?q=Maheshwaram+X+Road+Pulimamidi+Road+R.R+Dist+501359"
                  target="_blank"
                  ml={6}
                >
                  View on Google Maps
                </Button>
              </Box>
              
              <Divider />

              <Box>
                <HStack spacing={2} color="primary" mb={2}>
                  <Phone size={18} />
                  <Text fontWeight="bold" fontSize="md">Contact Details</Text>
                </HStack>
                <VStack align="stretch" spacing={2} fontSize="sm" pl={6} color="text">
                  <Text fontWeight="semibold" fontSize="xs" color="gray.500">All Mobiles Sales & Services</Text>
                  <HStack>
                    <Phone size={14} />
                    <Text>Shafi (WhatsApp): +91 99493 39333</Text>
                  </HStack>
                  <HStack>
                    <Phone size={14} />
                    <Text>Ali: +91 99482 28184 / +91 99515 40166</Text>
                  </HStack>
                  <HStack>
                    <Clock size={14} />
                    <Text>20 Years Experience (Hardware & Software)</Text>
                  </HStack>
                </VStack>
              </Box>

              <Divider />

              <Box pl={6}>
                <Text fontWeight="bold" fontSize="xs" color="gray.500" mb={1}>Brands Serviced:</Text>
                <Text fontSize="xs" color="text">Samsung, Vivo, Oppo, Xiaomi (Mi), Infinix & more</Text>
              </Box>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default Navbar;
