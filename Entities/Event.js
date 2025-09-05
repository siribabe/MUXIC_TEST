/**
 * Event实体类 - 活动管理
 * 基于Event schema定义实现的活动数据操作类
 */

class Event {
    /**
     * 获取存储的活动数据
     * @returns {Array} 活动列表
     */
    static getStoredEvents() {
      try {
        const stored = localStorage.getItem('muxic_events');
        if (stored) {
          return JSON.parse(stored);
        }
        
        // 如果没有存储数据，返回默认示例活动
        const defaultEvents = [
          {
            id: '1',
            title: '演唱会示例',
            description: '这是一个示例演唱会',
            venue: '体育馆',
            date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30天后
            image_url: null,
            price: 200,
            total_seats: 1000,
            available_seats: 800,
            status: 'on_sale',
            seat_layout: {
              rows: 20,
              seats_per_row: 50,
              blocked_seats: []
            }
          }
        ];
        
        // 存储默认数据
        this.saveEvents(defaultEvents);
        return defaultEvents;
      } catch (error) {
        console.error('获取存储活动失败:', error);
        return [];
      }
    }

    /**
     * 保存活动数据到本地存储
     * @param {Array} events - 活动列表
     */
    static saveEvents(events) {
      try {
        localStorage.setItem('muxic_events', JSON.stringify(events));
      } catch (error) {
        console.error('保存活动数据失败:', error);
      }
    }

    /**
     * 获取活动列表
     * @param {string} sortBy - 排序方式（如：'-date' 表示按日期倒序）
     * @returns {Promise<Array>} 活动列表
     */
    static async list(sortBy = '') {
      try {
        let events = this.getStoredEvents();
        
        // 排序逻辑
        if (sortBy) {
          const isDesc = sortBy.startsWith('-');
          const field = isDesc ? sortBy.substring(1) : sortBy;
          
          events.sort((a, b) => {
            let aValue = a[field];
            let bValue = b[field];
            
            // 处理日期排序
            if (field === 'date') {
              aValue = new Date(aValue).getTime();
              bValue = new Date(bValue).getTime();
            }
            
            if (isDesc) {
              return bValue > aValue ? 1 : -1;
            } else {
              return aValue > bValue ? 1 : -1;
            }
          });
        }
        
        return Promise.resolve(events);
      } catch (error) {
        console.error('获取活动列表失败:', error);
        throw error;
      }
    }
    
    /**
     * 根据条件过滤活动
     * @param {Object} conditions - 过滤条件
     * @param {string} sortBy - 排序方式
     * @returns {Promise<Array>} 过滤后的活动列表
     */
    static async filter(conditions = {}, sortBy = '') {
      try {
        // 先获取所有活动
        const allEvents = await this.list(sortBy);
        
        // 根据条件过滤
        let filteredEvents = allEvents;
        
        if (conditions.status) {
          filteredEvents = filteredEvents.filter(event => event.status === conditions.status);
        }
        
        if (conditions.venue) {
          filteredEvents = filteredEvents.filter(event => 
            event.venue.toLowerCase().includes(conditions.venue.toLowerCase())
          );
        }
        
        return filteredEvents;
      } catch (error) {
        console.error('过滤活动失败:', error);
        throw error;
      }
    }
    
    /**
     * 创建新活动
     * @param {Object} eventData - 活动数据
     * @returns {Promise<Object>} 创建的活动信息
     */
    static async create(eventData) {
      try {
        // 获取现有活动
        const events = this.getStoredEvents();
        
        // 生成新的活动ID
        const newEvent = {
          id: Date.now().toString(),
          ...eventData,
          available_seats: eventData.available_seats || eventData.total_seats || 100,
          status: eventData.status || 'on_sale',
          seat_layout: eventData.seat_layout || {
            rows: 10,
            seats_per_row: 10,
            blocked_seats: []
          },
          created_at: new Date().toISOString()
        };
        
        // 添加到活动列表
        events.push(newEvent);
        
        // 保存到本地存储
        this.saveEvents(events);
        
        console.log('创建活动成功:', newEvent);
        return Promise.resolve(newEvent);
      } catch (error) {
        console.error('创建活动失败:', error);
        throw error;
      }
    }
    
    /**
     * 更新活动信息
     * @param {string} eventId - 活动ID
     * @param {Object} updateData - 更新的数据
     * @returns {Promise<Object>} 更新后的活动信息
     */
    static async update(eventId, updateData) {
      try {
        const events = this.getStoredEvents();
        const eventIndex = events.findIndex(e => e.id === eventId);
        
        if (eventIndex === -1) {
          throw new Error('活动不存在');
        }
        
        // 更新活动数据
        const updatedEvent = {
          ...events[eventIndex],
          ...updateData,
          updated_at: new Date().toISOString()
        };
        
        events[eventIndex] = updatedEvent;
        this.saveEvents(events);
        
        console.log(`更新活动 ${eventId} 成功:`, updatedEvent);
        return Promise.resolve(updatedEvent);
      } catch (error) {
        console.error('更新活动失败:', error);
        throw error;
      }
    }
    
    /**
     * 删除活动
     * @param {string} eventId - 活动ID
     * @returns {Promise<Object>} 删除结果
     */
    static async delete(eventId) {
      try {
        const events = this.getStoredEvents();
        const eventIndex = events.findIndex(e => e.id === eventId);
        
        if (eventIndex === -1) {
          throw new Error('活动不存在');
        }
        
        // 从数组中移除活动
        const deletedEvent = events.splice(eventIndex, 1)[0];
        this.saveEvents(events);
        
        console.log(`删除活动 ${eventId} 成功:`, deletedEvent.title);
        return Promise.resolve({ success: true, id: eventId, event: deletedEvent });
      } catch (error) {
        console.error('删除活动失败:', error);
        throw error;
      }
    }
    
    /**
     * 根据ID获取单个活动
     * @param {string} eventId - 活动ID
     * @returns {Promise<Object>} 活动信息
     */
    static async findById(eventId) {
      try {
        const events = this.getStoredEvents();
        const event = events.find(e => e.id === eventId);
        
        if (!event) {
          throw new Error('活动不存在');
        }
        
        return Promise.resolve(event);
      } catch (error) {
        console.error('获取活动详情失败:', error);
        throw error;
      }
    }
  }
  
  // 同时支持命名导出和默认导出
  export { Event };
  export default Event;