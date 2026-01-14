// Build counter utility for tracking portfolio deployments
export class BuildCounter {
  private static readonly BUILD_COUNT_KEY = 'roshan_portfolio_build_count'
  private static readonly LAST_BUILD_KEY = 'roshan_portfolio_last_build'
  private static readonly FIRST_BUILD_KEY = 'roshan_portfolio_first_build'
  private static readonly VISITOR_COUNT_KEY = 'roshan_portfolio_visitor_count'
  
  // Event listeners for build count changes
  private static listeners: ((count: number) => void)[] = []
  
  static addListener(callback: (count: number) => void) {
    this.listeners.push(callback)
  }
  
  static removeListener(callback: (count: number) => void) {
    this.listeners = this.listeners.filter(listener => listener !== callback)
  }
  
  private static notifyListeners(count: number) {
    this.listeners.forEach(listener => listener(count))
  }

  static incrementBuild(): number {
    if (typeof window === 'undefined') return 1
    
    const currentCount = this.getBuildCount()
    const newCount = currentCount + 1
    const now = new Date().toISOString()
    
    localStorage.setItem(this.BUILD_COUNT_KEY, newCount.toString())
    localStorage.setItem(this.LAST_BUILD_KEY, now)
    
    // Set first build date if not exists
    if (!localStorage.getItem(this.FIRST_BUILD_KEY)) {
      localStorage.setItem(this.FIRST_BUILD_KEY, now)
    }
    
    // Notify all listeners about the build count change
    this.notifyListeners(newCount)
    
    return newCount
  }

  static getBuildCount(): number {
    if (typeof window === 'undefined') return 1
    const count = localStorage.getItem(this.BUILD_COUNT_KEY)
    const buildCount = count ? parseInt(count, 10) : 0
    
    // If no builds recorded yet, initialize with build #1
    if (buildCount === 0) {
      this.initializeBuildCounter()
      return 1
    }
    
    return buildCount
  }

  static initializeBuildCounter(): void {
    if (typeof window === 'undefined') return
    
    const now = new Date().toISOString()
    localStorage.setItem(this.BUILD_COUNT_KEY, '1')
    localStorage.setItem(this.FIRST_BUILD_KEY, now)
    localStorage.setItem(this.LAST_BUILD_KEY, now)
  }

  static getLastBuildDate(): string {
    if (typeof window === 'undefined') return new Date().toISOString()
    return localStorage.getItem(this.LAST_BUILD_KEY) || new Date().toISOString()
  }

  static getFirstBuildDate(): string {
    if (typeof window === 'undefined') return new Date().toISOString()
    return localStorage.getItem(this.FIRST_BUILD_KEY) || new Date().toISOString()
  }

  static incrementVisitor(): number {
    if (typeof window === 'undefined') return 1
    const currentCount = this.getVisitorCount()
    const newCount = currentCount + 1
    localStorage.setItem(this.VISITOR_COUNT_KEY, newCount.toString())
    return newCount
  }

  static getVisitorCount(): number {
    if (typeof window === 'undefined') return 1
    const count = localStorage.getItem(this.VISITOR_COUNT_KEY)
    return count ? parseInt(count, 10) : 0
  }

  static getBuildFrequency(): string {
    const firstBuild = new Date(this.getFirstBuildDate())
    const lastBuild = new Date(this.getLastBuildDate())
    const daysDiff = Math.max(1, Math.ceil((lastBuild.getTime() - firstBuild.getTime()) / (1000 * 60 * 60 * 24)))
    const buildsPerDay = (this.getBuildCount() / daysDiff).toFixed(1)
    return buildsPerDay
  }

  static getRandomFunFact(): string {
    const facts = [
      `This portfolio has been deployed ${this.getBuildCount()} times - that's dedication! 🚀`,
      `Build frequency: ${this.getBuildFrequency()} deployments per day - DevOps in action! ⚡`,
      `${this.getVisitorCount()} visitors have witnessed this CI/CD magic ✨`,
      `Last deployment: ${new Date(this.getLastBuildDate()).toLocaleDateString()} - Always improving! 🔄`,
      `Fun fact: Each build represents hours of coding and coffee ☕`,
      `This portfolio practices what it preaches - continuous deployment! 🎯`,
      `Build #${this.getBuildCount()} - Because perfection is a journey, not a destination 🌟`,
      `Uptime: 99.9% (the 0.1% was coffee breaks) ☕`,
      `Zero downtime deployments - just like in production! 🎪`,
      `This portfolio has survived ${this.getBuildCount()} deployments and counting! 💪`
    ]
    return facts[Math.floor(Math.random() * facts.length)]
  }
}