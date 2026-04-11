import ThemeService from '../modules/theme/theme.service.ts'
import { SERVICES } from '../types/services.types.ts'

class IoC {
  private instances: { [key: string]: any } = {}

  public getOrCreateInstance<T>(name: string): T {
    const instance = this.instances[name]

    if (instance) return instance

    let newInstance: any

    switch (name) {
      case SERVICES.THEME:
        newInstance = new ThemeService()
        break
      default:
        break
    }

    this.instances[name] = newInstance
    console.log('New instance created', name)

    return newInstance
  }

  public cleanUp(name: string): void {
    switch (name) {
      case SERVICES.THEME:
        delete this.instances[SERVICES.THEME]
        break
      default:
        break
    }
  }
}

export default new IoC()
