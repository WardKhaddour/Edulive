import { BASE_URL } from '@/common/configs/env'
import { ITokenService } from '@/common/services/token.service'
import axios, { AxiosError, AxiosInstance } from 'axios'
import { ISerializeToFormData } from '../adapters/serialize-to-form-data.interface'
import { GraphQLError } from '../error/graphql-error'

type RequestConfig = {
  headers?: Record<string, string>
}

type Variables = Record<string, unknown>

export interface IGraphQLClient {
  request<Res>(
    document: string,
    variables?: Variables,
    config?: RequestConfig,
  ): Promise<Res>
  authorize: () => {
    request: <Res>(
      document: string,
      variables?: Variables,
      config?: RequestConfig,
    ) => Promise<Res>
  }
}

export class GraphQLClient implements IGraphQLClient {
  private axiosInstance: AxiosInstance
  constructor(
    private readonly tokenService: ITokenService,
    private readonly serializeToFromData: ISerializeToFormData,
  ) {
    this.axiosInstance = axios.create()
  }

  async request<Res>(
    document: string,
    variables?: Variables,
    config?: RequestConfig,
  ): Promise<Res> {
    try {
      const req = this.serializeToFromData.mapToFormData(document, variables)
      const res = await this.axiosInstance.post<
        Variables,
        { data: { data: Res; errors?: GraphQLError[] } }
      >(BASE_URL, req, {
        headers: {
          ...config?.headers,
          'apollo-require-preflight': 'true',
          'keep-alive': true,
        },
      })
      if (res.data.errors) {
        throw new GraphQLError(
          res.data.errors[0].extensions,
          res.data.errors[0].message,
        )
      }
      return res.data.data
    } catch (err) {
      if (err instanceof AxiosError) {
        throw new Error(err.message)
      }
      throw err
    }
  }

  authorize() {
    return {
      request: <Res>(
        document: string,
        variables?: Variables,
        config?: RequestConfig,
      ) => {
        return this.request<Res>(document, variables, {
          ...config,
          headers: {
            ...config?.headers,
            Authorization: `Bearer ${this.tokenService.getAccessToken()}`,
          },
        })
      },
    }
  }
}
