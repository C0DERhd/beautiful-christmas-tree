/**
 * 应用配置文件
 * Application Configuration
 */

export const CONFIG = {
  /**
   * 是否启用手势控制
   * Enable Gesture Control
   * 
   * true: 启用手势控制（需要访问 TensorFlow CDN，国内用户需要梯子）
   * false: 禁用手势控制（只使用鼠标/触摸控制，国内用户推荐）
   */
  ENABLE_GESTURE_CONTROL: true,
  
  /**
   * 手势模型加载超时时间（毫秒）
   * Gesture Model Loading Timeout (ms)
   * 
   * 如果超过此时间模型仍未加载完成，将自动禁用手势功能
   */
  GESTURE_LOADING_TIMEOUT: 30000, // 30 seconds
  
  /**
   * 是否显示摄像头窗口
   * Show Camera Window
   */
  SHOW_CAMERA_WINDOW: true,
};
