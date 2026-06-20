import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, UserProfile, ShippingAddress } from '../types';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { auth, db, googleProvider, isFirebaseConfigured } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  signInWithPopup,
  onAuthStateChanged,
  updateProfile as updateAuthProfile
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';

interface ShopContextType {
  user: UserProfile | null;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  loading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  // Auth
  register: (email: string, password: string, name: string) => Promise<UserProfile>;
  login: (email: string, password: string) => Promise<UserProfile>;
  loginWithGoogle: () => Promise<UserProfile>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  updateProfileData: (name: string, phone: string, address: string) => Promise<void>;
  // Cart
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  // Products ADMs
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (productId: string, productData: Partial<Product>) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  // Orders
  placeOrder: (shippingAddress: ShippingAddress, stripeTokenId?: string) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Local storage keys for offline/demo support
  const L_USER = 'eshop_user';
  const L_PRODUCTS = 'eshop_products';
  const L_CART = 'eshop_cart';
  const L_ORDERS = 'eshop_orders';

  // State Initialization
  useEffect(() => {
    const initializeAppStates = async () => {
      setLoading(true);
      try {
        if (isFirebaseConfigured && auth && db) {
          // --- REAL FIREBASE PATH ---
          // 1. Listen to auth state changes
          const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
              // Retrieve additional profile info
              const userRef = doc(db, 'users', firebaseUser.uid);
              const userSnap = await getDoc(userRef);

              if (userSnap.exists()) {
                setUser(userSnap.data() as UserProfile);
              } else {
                // Initialize default database user document (first user is admin for convenience)
                const isFirstUser = (await getDocs(collection(db, 'users'))).empty;
                const newProfile: UserProfile = {
                  uid: firebaseUser.uid,
                  email: firebaseUser.email || '',
                  displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Member',
                  role: isFirstUser ? 'admin' : 'customer',
                  createdAt: new Date().toISOString(),
                };
                await setDoc(userRef, newProfile);
                setUser(newProfile);
              }
            } else {
              setUser(null);
            }
          });

          // 2. Load dynamic Products from Firestore, fallback seed if empty
          const prodCollectionRef = collection(db, 'products');
          const prodSnap = await getDocs(prodCollectionRef);
          if (prodSnap.empty) {
            // Seed products
            for (const item of MOCK_PRODUCTS) {
              await setDoc(doc(db, 'products', item.id), item);
            }
            setProducts(MOCK_PRODUCTS);
          } else {
            const list: Product[] = [];
            prodSnap.forEach((d) => {
              list.push({ ...d.data(), id: d.id } as Product);
            });
            setProducts(list);
          }

          // 3. Load orders
          const ordersColRef = collection(db, 'orders');
          const ordersSnap = await getDocs(ordersColRef);
          const ordersList: Order[] = [];
          ordersSnap.forEach((d) => {
            ordersList.push({ ...d.data(), id: d.id } as Order);
          });
          setOrders(ordersList);

          return () => {
            unsubscribeAuth();
          };
        } else {
          // --- DEMO MOCK PATH ---
          // Set up mock users/products
          const storedUser = localStorage.getItem(L_USER);
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          } else {
            // Seed an offline default Administrator profile for preview testers
            const defaultDemoAdmin: UserProfile = {
              uid: 'demo_admin',
              email: 'admin@eshop.com',
              displayName: 'Demo Administrator',
              role: 'admin',
              phoneNumber: '+1 (555) 987-6543',
              address: '1600 Amphitheatre Pkwy, Mountain View, CA 94043',
              createdAt: new Date().toISOString()
            };
            localStorage.setItem(L_USER, JSON.stringify(defaultDemoAdmin));
            setUser(defaultDemoAdmin);
          }

          const storedProducts = localStorage.getItem(L_PRODUCTS);
          if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
          } else {
            localStorage.setItem(L_PRODUCTS, JSON.stringify(MOCK_PRODUCTS));
            setProducts(MOCK_PRODUCTS);
          }

          const storedOrders = localStorage.getItem(L_ORDERS);
          if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
          } else {
            // Pre-load a completed order for better visual experience of the history and admin panels
            const sampleOrder: Order = {
              id: 'ord_sample_9821',
              userId: 'demo_admin',
              items: [
                { product: MOCK_PRODUCTS[0], quantity: 1 },
                { product: MOCK_PRODUCTS[5], quantity: 2 }
              ],
              shippingAddress: {
                fullName: 'Demo Administrator',
                addressLine1: '1600 Amphitheatre Pkwy',
                city: 'Mountain View',
                postalCode: '94043',
                country: 'United States',
                phone: '+1 (555) 987-6543'
              },
              totalAmount: 379.97,
              status: 'Paid',
              paymentMethod: 'Stripe Credit Card',
              orderDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
              paymentResult: {
                id: 'ch_test_9238',
                status: 'succeeded',
                email_address: 'admin@eshop.com'
              }
            };
            localStorage.setItem(L_ORDERS, JSON.stringify([sampleOrder]));
            setOrders([sampleOrder]);
          }
        }
      } catch (err) {
        console.error('Error loading states:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAppStates();
  }, []);

  // Cart Local Storage Loader
  useEffect(() => {
    const storedCart = localStorage.getItem(L_CART);
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  // Sync Cart to Local Storage whenever it changes
  useEffect(() => {
    localStorage.setItem(L_CART, JSON.stringify(cart));
  }, [cart]);

  // Auth Functions
  const register = async (email: string, password: string, name: string): Promise<UserProfile> => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && auth && db) {
        const credentials = await createUserWithEmailAndPassword(auth, email, password);
        await updateAuthProfile(credentials.user, { displayName: name });
        // Standard user role is customer, unless we have no other users
        const usersCol = await getDocs(collection(db, 'users'));
        const isFirst = usersCol.empty;
        const profile: UserProfile = {
          uid: credentials.user.uid,
          email,
          displayName: name,
          role: isFirst ? 'admin' : 'customer',
          createdAt: new Date().toISOString(),
        };
        await setDoc(doc(db, 'users', credentials.user.uid), profile);
        setUser(profile);
        return profile;
      } else {
        // Offline custom customer creation
        const profile: UserProfile = {
          uid: 'uid_' + Date.now(),
          email,
          displayName: name,
          role: 'customer',
          createdAt: new Date().toISOString()
        };
        setUser(profile);
        localStorage.setItem(L_USER, JSON.stringify(profile));
        return profile;
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<UserProfile> => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && auth && db) {
        const credentials = await signInWithEmailAndPassword(auth, email, password);
        const userSnap = await getDoc(doc(db, 'users', credentials.user.uid));
        if (userSnap.exists()) {
          const profile = userSnap.data() as UserProfile;
          setUser(profile);
          return profile;
        } else {
          throw new Error('User profile record not found in Firestore.');
        }
      } else {
        // Simple client-side backdoor for test convenience
        if (email === 'admin@eshop.com') {
          const adminProfile: UserProfile = {
            uid: 'demo_admin',
            email: 'admin@eshop.com',
            displayName: 'Demo Administrator',
            role: 'admin',
            phoneNumber: '+1 (555) 987-6543',
            address: '1600 Amphitheatre Pkwy, Mountain View, CA 94043',
            createdAt: new Date().toISOString()
          };
          setUser(adminProfile);
          localStorage.setItem(L_USER, JSON.stringify(adminProfile));
          return adminProfile;
        }

        const profile: UserProfile = {
          uid: 'uid_' + Date.now(),
          email,
          displayName: email.split('@')[0],
          role: 'customer',
          createdAt: new Date().toISOString()
        };
        setUser(profile);
        localStorage.setItem(L_USER, JSON.stringify(profile));
        return profile;
      }
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<UserProfile> => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && auth && googleProvider && db) {
        const credentials = await signInWithPopup(auth, googleProvider);
        const userRef = doc(db, 'users', credentials.user.uid);
        const userSnap = await getDoc(userRef);

        let profile: UserProfile;
        if (userSnap.exists()) {
          profile = userSnap.data() as UserProfile;
        } else {
          profile = {
            uid: credentials.user.uid,
            email: credentials.user.email || '',
            displayName: credentials.user.displayName || 'Google User',
            role: 'customer',
            createdAt: new Date().toISOString(),
          };
          await setDoc(userRef, profile);
        }
        setUser(profile);
        return profile;
      } else {
        // Local simulation fallback
        const profile: UserProfile = {
          uid: 'g_user_' + Date.now(),
          email: 'google.visitor@gmail.com',
          displayName: 'Google Visitor',
          role: 'customer',
          photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
          createdAt: new Date().toISOString()
        };
        setUser(profile);
        localStorage.setItem(L_USER, JSON.stringify(profile));
        return profile;
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && auth) {
        await signOut(auth);
      } else {
        localStorage.removeItem(L_USER);
      }
      setUser(null);
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email: string) => {
    if (isFirebaseConfigured && auth) {
      await sendPasswordResetEmail(auth, email);
    } else {
      console.log(`Password reset email mock-sent to: ${email}`);
    }
  };

  const updateProfileData = async (name: string, phone: string, address: string) => {
    if (!user) return;
    setLoading(true);
    try {
      const updatedProfile = {
        ...user,
        displayName: name,
        phoneNumber: phone,
        address: address
      };

      if (isFirebaseConfigured && auth && db) {
        if (auth.currentUser) {
          await updateAuthProfile(auth.currentUser, { displayName: name });
        }
        await setDoc(doc(db, 'users', user.uid), updatedProfile, { merge: true });
      } else {
        localStorage.setItem(L_USER, JSON.stringify(updatedProfile));
      }
      setUser(updatedProfile);
    } finally {
      setLoading(false);
    }
  };

  // Cart Functions
  const addToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.countInStock, item.quantity + quantity) }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = (): number => {
    return cart.reduce((tot, item) => tot + item.product.price * item.quantity, 0);
  };

  const getCartItemsCount = (): number => {
    return cart.reduce((tot, item) => tot + item.quantity, 0);
  };

  // Product ADM CRUD Functions
  const addProduct = async (productData: Omit<Product, 'id'>) => {
    setLoading(true);
    try {
      const newId = 'prod_' + Math.random().toString(36).substring(2, 9);
      const newProduct: Product = { ...productData, id: newId };

      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'products', newId), newProduct);
      }

      setProducts((prev) => {
        const next = [...prev, newProduct];
        if (!isFirebaseConfigured) {
          localStorage.setItem(L_PRODUCTS, JSON.stringify(next));
        }
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (productId: string, productData: Partial<Product>) => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && db) {
        await updateDoc(doc(db, 'products', productId), productData);
      }

      setProducts((prev) => {
        const next = prev.map((p) => (p.id === productId ? { ...p, ...productData } : p));
        if (!isFirebaseConfigured) {
          localStorage.setItem(L_PRODUCTS, JSON.stringify(next));
        }
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId: string) => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && db) {
        await deleteDoc(doc(db, 'products', productId));
      }

      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== productId);
        if (!isFirebaseConfigured) {
          localStorage.setItem(L_PRODUCTS, JSON.stringify(next));
        }
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  // Orders Functions
  const placeOrder = async (shippingAddress: ShippingAddress, stripeTokenId?: string): Promise<Order> => {
    if (!user) throw new Error('You must be registered or logged in to checkout your items.');
    setLoading(true);
    try {
      const paymentId = stripeTokenId || 'pk_mock_' + Math.random().toString(36).substring(2, 10);
      const newOrder: Order = {
        id: 'ord_' + Math.floor(100000 + Math.random() * 900000),
        userId: user.uid,
        items: [...cart],
        shippingAddress,
        totalAmount: Number((getCartTotal() * 1.08 + 15).toFixed(2)), // Taxes & shipping included
        status: 'Paid',
        paymentMethod: 'Stripe Credit Card',
        orderDate: new Date().toISOString(),
        paymentResult: {
          id: paymentId,
          status: 'succeeded',
          email_address: user.email
        }
      };

      if (isFirebaseConfigured && db) {
        await setDoc(doc(db, 'orders', newOrder.id), newOrder);
      }

      setOrders((prev) => {
        const next = [newOrder, ...prev];
        if (!isFirebaseConfigured) {
          localStorage.setItem(L_ORDERS, JSON.stringify(next));
        }
        return next;
      });

      // Clear dynamic cart state
      clearCart();
      return newOrder;
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    setLoading(true);
    try {
      if (isFirebaseConfigured && db) {
        await updateDoc(doc(db, 'orders', orderId), { status });
      }

      setOrders((prev) => {
        const next = prev.map((o) => (o.id === orderId ? { ...o, status } : o));
        if (!isFirebaseConfigured) {
          localStorage.setItem(L_ORDERS, JSON.stringify(next));
        }
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ShopContext.Provider
      value={{
        user,
        products,
        cart,
        orders,
        loading,
        searchQuery,
        setSearchQuery,
        register,
        login,
        loginWithGoogle,
        logout,
        forgotPassword,
        updateProfileData,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartTotal,
        getCartItemsCount,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used inside a ShopProvider framework.');
  }
  return context;
};
