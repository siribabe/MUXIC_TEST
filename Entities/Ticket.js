/**
 * Ticket实体类 - 票券管理
 * 基于Ticket schema定义实现的票券数据操作类
 */

class Ticket {
    /**
     * 根据条件过滤票券
     * @param {Object} conditions - 过滤条件
     * @param {string} sortBy - 排序方式
     * @returns {Promise<Array>} 票券列表
     */
    static async filter(conditions = {}, sortBy = '') {
      try {
        // 模拟根据用户ID获取票券列表
        const mockTickets = [
          {
            id: '1',
            event_id: '1',
            user_id: conditions.user_id || '1',
            seat_number: 'A-10',
            purchase_price: 200,
            qr_code: 'QR_' + Date.now(),
            status: 'active',
            purchase_date: new Date().toISOString()
          }
        ];
        
        // 根据条件过滤
        let filteredTickets = mockTickets;
        
        if (conditions.user_id) {
          filteredTickets = filteredTickets.filter(ticket => 
            ticket.user_id === conditions.user_id
          );
        }
        
        if (conditions.event_id) {
          filteredTickets = filteredTickets.filter(ticket => 
            ticket.event_id === conditions.event_id
          );
        }
        
        if (conditions.status) {
          filteredTickets = filteredTickets.filter(ticket => 
            ticket.status === conditions.status
          );
        }
        
        return Promise.resolve(filteredTickets);
      } catch (error) {
        console.error('过滤票券失败:', error);
        throw error;
      }
    }
    
    /**
     * 创建新票券（购票）
     * @param {Object} ticketData - 票券数据
     * @returns {Promise<Object>} 创建的票券信息
     */
    static async create(ticketData) {
      try {
        const newTicket = {
          id: Date.now().toString(),
          ...ticketData,
          qr_code: 'QR_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
          status: 'active',
          purchase_date: new Date().toISOString()
        };
        
        console.log('创建票券:', newTicket);
        return Promise.resolve(newTicket);
      } catch (error) {
        console.error('创建票券失败:', error);
        throw error;
      }
    }
    
    /**
     * 更新票券状态
     * @param {string} ticketId - 票券ID
     * @param {Object} updateData - 更新数据
     * @returns {Promise<Object>} 更新结果
     */
    static async update(ticketId, updateData) {
      try {
        console.log(`更新票券 ${ticketId}:`, updateData);
        return Promise.resolve({ id: ticketId, ...updateData });
      } catch (error) {
        console.error('更新票券失败:', error);
        throw error;
      }
    }
    
    /**
     * 使用票券（入场）
     * @param {string} ticketId - 票券ID
     * @returns {Promise<Object>} 使用结果
     */
    static async use(ticketId) {
      try {
        const result = await this.update(ticketId, { 
          status: 'used',
          used_date: new Date().toISOString()
        });
        
        return result;
      } catch (error) {
        console.error('使用票券失败:', error);
        throw error;
      }
    }
    
    /**
     * 根据ID获取票券详情
     * @param {string} ticketId - 票券ID
     * @returns {Promise<Object>} 票券信息
     */
    static async findById(ticketId) {
      try {
        // 模拟根据ID查找票券
        const mockTicket = {
          id: ticketId,
          event_id: '1',
          user_id: '1',
          seat_number: 'A-10',
          purchase_price: 200,
          qr_code: 'QR_' + ticketId,
          status: 'active',
          purchase_date: new Date().toISOString()
        };
        
        return Promise.resolve(mockTicket);
      } catch (error) {
        console.error('获取票券详情失败:', error);
        throw error;
      }
    }
  }
  
  // 同时支持命名导出和默认导出
  export { Ticket };
  export default Ticket;