import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  where,
  limit
} from 'firebase/firestore';
import { db } from '../firebase';

export const productService = {
  // Add a new product
  async addProduct(productData) {
    try {
      console.log('🔥 FIRESTORE: Adding new product...');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('📦 Product Data:', productData);
      
      const docRef = await addDoc(collection(db, 'products'), {
        ...productData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      
      console.log('✅ FIRESTORE: Product added successfully!');
      console.log('🆔 Document ID:', docRef.id);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      
      return docRef.id;
    } catch (error) {
      console.error('❌ FIRESTORE: Error adding product:', error);
      throw error;
    }
  },

  // Get all products with detailed logging
  async getAllProducts() {
    try {
      console.log('🔥 FIRESTORE: Fetching all products...');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      
      const startTime = Date.now();
      const querySnapshot = await getDocs(collection(db, 'products'));
      const endTime = Date.now();
      
      const products = [];
      let productCount = 0;
      
      querySnapshot.forEach((doc) => {
        const productData = {
          id: doc.id,
          ...doc.data(),
        };
        products.push(productData);
        productCount++;
        
        // Log each product
        console.log(`📦 Product ${productCount}:`, {
          id: productData.id,
          title: productData.title,
          price: productData.price,
          description: productData.description?.substring(0, 50) + '...',
          imageUrl: productData.imageUrl ? '✓ Has image' : '○ No image',
          status: productData.status,
          createdAt: productData.createdAt?.toDate?.() || 'Unknown'
        });
      });
      
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.log('✅ FIRESTORE: Products fetched successfully!');
      console.log('📊 Total products found:', productCount);
      console.log('⏱️  Fetch time:', `${endTime - startTime}ms`);
      console.log('🔗 Collection path: products');
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      
      // Log full product array for inspection
      console.log('📋 COMPLETE PRODUCT DATA:');
      console.log(JSON.stringify(products, null, 2));
      console.log('\n');
      
      return products;
    } catch (error) {
      console.error('❌ FIRESTORE: Error getting products:', error);
      console.error('🔍 Error details:', {
        code: error.code,
        message: error.message,
        stack: error.stack
      });
      throw error;
    }
  },

  // Get products with real-time updates
  subscribeToProducts(callback) {
    try {
      console.log('🔥 FIRESTORE: Setting up real-time listener...');
      
      const q = query(
        collection(db, 'products'),
        orderBy('createdAt', 'desc')
      );
      
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        console.log('🔄 FIRESTORE: Real-time update received!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        const products = [];
        let changeCount = 0;
        
        querySnapshot.docChanges().forEach((change) => {
          changeCount++;
          console.log(`🔄 Change ${changeCount}:`, {
            type: change.type,
            id: change.doc.id,
            data: change.doc.data()
          });
        });
        
        querySnapshot.forEach((doc) => {
          products.push({
            id: doc.id,
            ...doc.data(),
          });
        });
        
        console.log('📊 Real-time products count:', products.length);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
        
        callback(products);
      }, (error) => {
        console.error('❌ FIRESTORE: Real-time listener error:', error);
      });
      
      return unsubscribe;
    } catch (error) {
      console.error('❌ FIRESTORE: Error setting up listener:', error);
      throw error;
    }
  },

  // Get products with filters and pagination
  async getProductsWithQuery(options = {}) {
    try {
      const {
        limitCount = 10,
        status = null,
        orderByField = 'createdAt',
        orderDirection = 'desc'
      } = options;
      
      console.log('🔥 FIRESTORE: Fetching products with query...');
      console.log('🔍 Query options:', options);
      
      let q = query(collection(db, 'products'));
      
      // Add filters
      if (status) {
        q = query(q, where('status', '==', status));
      }
      
      // Add ordering
      q = query(q, orderBy(orderByField, orderDirection));
      
      // Add limit
      q = query(q, limit(limitCount));
      
      const querySnapshot = await getDocs(q);
      const products = [];
      
      querySnapshot.forEach((doc) => {
        products.push({
          id: doc.id,
          ...doc.data(),
        });
      });
      
      console.log('✅ FIRESTORE: Query completed!');
      console.log('📊 Products returned:', products.length);
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      
      return products;
    } catch (error) {
      console.error('❌ FIRESTORE: Query error:', error);
      throw error;
    }
  },

  // Update a product
  async updateProduct(productId, productData) {
    try {
      console.log('🔥 FIRESTORE: Updating product...');
      console.log('🆔 Product ID:', productId);
      
      const productRef = doc(db, 'products', productId);
      await updateDoc(productRef, {
        ...productData,
        updatedAt: serverTimestamp(),
      });
      
      console.log('✅ FIRESTORE: Product updated successfully!\n');
    } catch (error) {
      console.error('❌ FIRESTORE: Error updating product:', error);
      throw error;
    }
  },

  // Delete a product
  async deleteProduct(productId) {
    try {
      console.log('🔥 FIRESTORE: Deleting product...');
      console.log('🆔 Product ID:', productId);
      
      const productRef = doc(db, 'products', productId);
      await deleteDoc(productRef);
      
      console.log('✅ FIRESTORE: Product deleted successfully!\n');
    } catch (error) {
      console.error('❌ FIRESTORE: Error deleting product:', error);
      throw error;
    }
  },
};