import type { Request, Response } from "express";
import DatabaseInfoService from "#services/DatabaseInfoService";

interface OptionResponse {
  databases?: string[];
  currencies?: string[];
  statuses?: string[];
  products?: string[];
  providers?: string[];
}


export default class ApiController {
  static postSearchOptions(req: Request, res: Response): void {
    try {
      const result: OptionResponse  = {}
      if (req.body.database) {
        this.getDatabaseName(req, res);
      }
      if (req.body.currency) {
        this.getCurrencyOptions(req, res);
      }
      if (req.body.status) {
        this.getStatusOptions(req, res);
      }
      if (req.body.product) {
        this.getProductOptions(req, res);
      }
      if (req.body.provider) {
        result.providers = this.getProviderOptions(req, res);
      }
       res.json(result);
    } catch (error) {
      console.error("postSearchOptions error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
  static getDatabaseName(req: Request, res: Response): void {
    try {
      const dbs = DatabaseInfoService.getDatabaseOptions();
      res.json({ databases: dbs });
    } catch (error) {
      console.error("getDatabaseName error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
  static getCurrencyOptions(req: Request, res: Response): void {
    try {
      const dbs = DatabaseInfoService.getDatabaseOptions();
      res.json({ databases: dbs });
    } catch (error) {
      console.error("getDatabaseName error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
  static getStatusOptions(req: Request, res: Response): void {
    try {
      const dbs = DatabaseInfoService.getDatabaseOptions();
      res.json({ databases: dbs });
    } catch (error) {
      console.error("getDatabaseName error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
  static getProductOptions(req: Request, res: Response): void {
    try {
      const dbs = DatabaseInfoService.getDatabaseOptions();
      res.json({ databases: dbs });
    } catch (error) {
      console.error("getDatabaseName error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
  static getProviderOptions(req: Request, res: Response): any {
    try {
      const dbs = DatabaseInfoService.getDatabaseOptions();
      res.json({ databases: dbs });
    } catch (error) {
      console.error("getDatabaseName error:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
}
