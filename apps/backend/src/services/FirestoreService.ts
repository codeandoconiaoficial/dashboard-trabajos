import { db } from '../config/firebase';
import { Trabajo, Cliente, User, FotoMetadata } from '@pwa-dashboard/shared';
import { QueryConstraint, orderBy, limit, startAfter, where } from 'firebase/firestore';

export class FirestoreService {
  /**
   * Trabajos
   */
  async getTrabajos(
    page: number = 1,
    limitCount: number = 10,
    searchTerm: string = '',
    fechaDesde: string = '',
    fechaHasta: string = ''
  ): Promise<{ trabajos: Trabajo[]; totalPages: number }> {
    try {
      let query = db.collection('trabajos');

      // Aplicar filtros
      if (searchTerm) {
        query = query.where('direccion', '>=', searchTerm)
                   .where('direccion', '<=', searchTerm + '\uf8ff');
      }

      if (fechaDesde) {
        query = query.where('fechaTrabajo', '>=', new Date(fechaDesde));
      }

      if (fechaHasta) {
        query = query.where('fechaTrabajo', '<=', new Date(fechaHasta));
      }

      // Ordenar por prioridad y fecha
      query = query.orderBy('prioridad', 'desc')
                  .orderBy('fechaTrabajo', 'desc');

      // Paginación
      const offset = (page - 1) * limitCount;
      query = query.limit(limitCount);

      const snapshot = await query.get();
      const trabajos = snapshot.docs.map(doc => ({
        _id: doc.id,
        ...doc.data(),
      })) as Trabajo[];

      // Para obtener el total, necesitamos hacer otra consulta sin límite
      const countQuery = db.collection('trabajos');
      const countSnapshot = await countQuery.get();
      const totalCount = countSnapshot.size;
      const totalPages = Math.ceil(totalCount / limitCount);

      return { trabajos, totalPages };

    } catch (error) {
      console.error('❌ Error obteniendo trabajos:', error);
      throw new Error('Error al obtener trabajos');
    }
  }

  async getTrabajoById(id: string): Promise<Trabajo | null> {
    try {
      const doc = await db.collection('trabajos').doc(id).get();
      
      if (!doc.exists) {
        return null;
      }

      return {
        _id: doc.id,
        ...doc.data(),
      } as Trabajo;

    } catch (error) {
      console.error('❌ Error obteniendo trabajo:', error);
      throw new Error('Error al obtener trabajo');
    }
  }

  async createTrabajo(trabajoData: Omit<Trabajo, '_id'>): Promise<Trabajo> {
    try {
      const docRef = await db.collection('trabajos').add({
        ...trabajoData,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const doc = await docRef.get();
      return {
        _id: doc.id,
        ...doc.data(),
      } as Trabajo;

    } catch (error) {
      console.error('❌ Error creando trabajo:', error);
      throw new Error('Error al crear trabajo');
    }
  }

  async updateTrabajo(id: string, updateData: Partial<Trabajo>): Promise<Trabajo> {
    try {
      await db.collection('trabajos').doc(id).update({
        ...updateData,
        updatedAt: new Date(),
      });

      const doc = await db.collection('trabajos').doc(id).get();
      return {
        _id: doc.id,
        ...doc.data(),
      } as Trabajo;

    } catch (error) {
      console.error('❌ Error actualizando trabajo:', error);
      throw new Error('Error al actualizar trabajo');
    }
  }

  async deleteTrabajo(id: string): Promise<void> {
    try {
      await db.collection('trabajos').doc(id).delete();
    } catch (error) {
      console.error('❌ Error eliminando trabajo:', error);
      throw new Error('Error al eliminar trabajo');
    }
  }

  /**
   * Clientes
   */
  async getClientes(
    page: number = 1,
    limitCount: number = 10,
    searchTerm: string = ''
  ): Promise<{ clientes: Cliente[]; totalPages: number }> {
    try {
      let query = db.collection('clientes');

      if (searchTerm) {
        query = query.where('nombre', '>=', searchTerm)
                   .where('nombre', '<=', searchTerm + '\uf8ff');
      }

      query = query.orderBy('nombre', 'asc');

      const offset = (page - 1) * limitCount;
      query = query.limit(limitCount);

      const snapshot = await query.get();
      const clientes = snapshot.docs.map(doc => ({
        _id: doc.id,
        ...doc.data(),
      })) as Cliente[];

      const countSnapshot = await db.collection('clientes').get();
      const totalCount = countSnapshot.size;
      const totalPages = Math.ceil(totalCount / limitCount);

      return { clientes, totalPages };

    } catch (error) {
      console.error('❌ Error obteniendo clientes:', error);
      throw new Error('Error al obtener clientes');
    }
  }

  async getClienteById(id: string): Promise<Cliente | null> {
    try {
      const doc = await db.collection('clientes').doc(id).get();
      
      if (!doc.exists) {
        return null;
      }

      return {
        _id: doc.id,
        ...doc.data(),
      } as Cliente;

    } catch (error) {
      console.error('❌ Error obteniendo cliente:', error);
      throw new Error('Error al obtener cliente');
    }
  }

  async createCliente(clienteData: Omit<Cliente, '_id'>): Promise<Cliente> {
    try {
      const docRef = await db.collection('clientes').add({
        ...clienteData,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const doc = await docRef.get();
      return {
        _id: doc.id,
        ...doc.data(),
      } as Cliente;

    } catch (error) {
      console.error('❌ Error creando cliente:', error);
      throw new Error('Error al crear cliente');
    }
  }

  async updateCliente(id: string, updateData: Partial<Cliente>): Promise<Cliente> {
    try {
      await db.collection('clientes').doc(id).update({
        ...updateData,
        updatedAt: new Date(),
      });

      const doc = await db.collection('clientes').doc(id).get();
      return {
        _id: doc.id,
        ...doc.data(),
      } as Cliente;

    } catch (error) {
      console.error('❌ Error actualizando cliente:', error);
      throw new Error('Error al actualizar cliente');
    }
  }

  async deleteCliente(id: string): Promise<void> {
    try {
      await db.collection('clientes').doc(id).delete();
    } catch (error) {
      console.error('❌ Error eliminando cliente:', error);
      throw new Error('Error al eliminar cliente');
    }
  }

  /**
   * Usuarios
   */
  async getUsers(
    page: number = 1,
    limitCount: number = 10
  ): Promise<{ users: User[]; totalPages: number }> {
    try {
      let query = db.collection('users').orderBy('createdAt', 'desc');

      const offset = (page - 1) * limitCount;
      query = query.limit(limitCount);

      const snapshot = await query.get();
      const users = snapshot.docs.map(doc => ({
        _id: doc.id,
        ...doc.data(),
      })) as User[];

      const countSnapshot = await db.collection('users').get();
      const totalCount = countSnapshot.size;
      const totalPages = Math.ceil(totalCount / limitCount);

      return { users, totalPages };

    } catch (error) {
      console.error('❌ Error obteniendo usuarios:', error);
      throw new Error('Error al obtener usuarios');
    }
  }

  async getUserById(id: string): Promise<User | null> {
    try {
      const doc = await db.collection('users').doc(id).get();
      
      if (!doc.exists) {
        return null;
      }

      return {
        _id: doc.id,
        ...doc.data(),
      } as User;

    } catch (error) {
      console.error('❌ Error obteniendo usuario:', error);
      throw new Error('Error al obtener usuario');
    }
  }

  async createUser(userData: Omit<User, '_id'>): Promise<User> {
    try {
      const docRef = await db.collection('users').add({
        ...userData,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const doc = await docRef.get();
      return {
        _id: doc.id,
        ...doc.data(),
      } as User;

    } catch (error) {
      console.error('❌ Error creando usuario:', error);
      throw new Error('Error al crear usuario');
    }
  }

  async updateUser(id: string, updateData: Partial<User>): Promise<User> {
    try {
      await db.collection('users').doc(id).update({
        ...updateData,
        updatedAt: new Date(),
      });

      const doc = await db.collection('users').doc(id).get();
      return {
        _id: doc.id,
        ...doc.data(),
      } as User;

    } catch (error) {
      console.error('❌ Error actualizando usuario:', error);
      throw new Error('Error al actualizar usuario');
    }
  }

  async deleteUser(id: string): Promise<void> {
    try {
      await db.collection('users').doc(id).delete();
    } catch (error) {
      console.error('❌ Error eliminando usuario:', error);
      throw new Error('Error al eliminar usuario');
    }
  }
}

export const firestoreService = new FirestoreService();

