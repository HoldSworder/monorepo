import { Controller, Get } from '@nestjs/common'
import { CrawlerService } from './crawler.service'

@Controller('crawler')
export class CrawlerController {
  constructor(private readonly crawlerService: CrawlerService) {}

  @Get('/smzdm')
  getSmzdm() {
    return this.crawlerService.getSmzdm()
  }
}
